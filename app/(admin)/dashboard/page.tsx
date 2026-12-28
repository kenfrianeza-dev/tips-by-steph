import { redirect } from "next/navigation";
import { Container, ContainerHeader } from "@/app/_components/container";
import { DashboardClient } from "@/app/(admin)/dashboard/_components/dashboard-client";
import { DashboardService } from "@/domain/dashboard/dashboard.service";
import { verifySession } from "@/lib/auth";
import { ErrorCode, isAppErrorCode } from "@/lib/errors";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await verifySession();
  if (!session) return null;

  try {
    const data = await DashboardService.getOverview(session.permissions);
    return (
      <Container className="space-y-4">
        <ContainerHeader title="Dashboard" description="Overview of bookings, clients, and loyalty." />
        <DashboardClient initialData={data} />
      </Container>
    );
  } catch (error) {
    if (isAppErrorCode(error, ErrorCode.FORBIDDEN)) {
      redirect("/unauthorized");
    }
    throw error;
  }
}
