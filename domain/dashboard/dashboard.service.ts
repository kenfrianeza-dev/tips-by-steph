import { AppError } from "@/lib/errors";
import { getAppSettings } from "@/lib/app-settings";
import { DashboardPolicy } from "@/domain/dashboard/dashboard.policy";
import { DashboardRepo } from "@/domain/dashboard/dashboard.repo";
import type { ChartDataPoint, DashboardData } from "@/app/(admin)/dashboard/_types";

function monthKey(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
  }).format(date);
}

function monthLabel(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-PH", {
    timeZone,
    month: "short",
  }).format(date);
}

function lastTwelveMonths(timeZone: string, now = new Date()) {
  const months: { key: string; label: string }[] = [];
  for (let offset = 11; offset >= 0; offset -= 1) {
    const cursor = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset, 1));
    months.push({
      key: monthKey(cursor, timeZone),
      label: monthLabel(cursor, timeZone),
    });
  }
  return months;
}

export const DashboardService = {
  async getOverview(userPermissions: string[]): Promise<DashboardData> {
    if (!DashboardPolicy.view(userPermissions)) {
      throw AppError.forbidden("You do not have permission to view the dashboard.");
    }

    const settings = await getAppSettings();
    const [statusCounts, customerCount, readyCount, reservations] = await Promise.all([
      DashboardRepo.countReservationsByStatus(),
      DashboardRepo.countCustomers(),
      DashboardRepo.countReadyToRedeem(settings.loyaltyGoal),
      DashboardRepo.listReservationDatesAndServices(),
    ]);

    const countFor = (status: "PENDING" | "APPROVED" | "DECLINED") =>
      statusCounts.find((row) => row.status === status)?._count._all ?? 0;

    const months = lastTwelveMonths(settings.timezone);
    const monthlyTotals = new Map(months.map((month) => [month.key, 0]));
    const serviceTotals = new Map<string, number>();

    for (const reservation of reservations) {
      const key = monthKey(reservation.createdAt, settings.timezone);
      if (monthlyTotals.has(key)) {
        monthlyTotals.set(key, (monthlyTotals.get(key) ?? 0) + 1);
      }
      serviceTotals.set(
        reservation.service,
        (serviceTotals.get(reservation.service) ?? 0) + 1,
      );
    }

    const chartData: ChartDataPoint[] = months.map((month) => ({
      name: month.label,
      total: monthlyTotals.get(month.key) ?? 0,
    }));

    const serviceChartData: ChartDataPoint[] =
      settings.services.length > 0
        ? settings.services.map((service) => ({
            name: service,
            total: serviceTotals.get(service) ?? 0,
          }))
        : [...serviceTotals.entries()].map(([name, total]) => ({ name, total }));

    return {
      stats: [
        {
          title: "Pending",
          value: String(countFor("PENDING")),
          description: "reservations waiting for review",
        },
        {
          title: "Approved",
          value: String(countFor("APPROVED")),
          description: "confirmed visits",
        },
        {
          title: "Customers",
          value: String(customerCount),
          description: "clients with a loyalty card",
        },
        {
          title: "Ready to redeem",
          value: String(readyCount),
          description: `cards at ${settings.loyaltyGoal} stamps`,
        },
      ],
      chartData,
      serviceChartData,
    };
  },
};
