import { prisma } from "@/lib/prisma";

export const DashboardRepo = {
  async countReservationsByStatus() {
    return prisma.reservation.groupBy({
      by: ["status"],
      _count: { _all: true },
    });
  },

  async countCustomers() {
    return prisma.customer.count();
  },

  async countReadyToRedeem(loyaltyGoal: number) {
    return prisma.customer.count({
      where: { loyaltyPoints: { gte: loyaltyGoal } },
    });
  },

  async listReservationDatesAndServices() {
    return prisma.reservation.findMany({
      select: { createdAt: true, service: true },
    });
  },
};
