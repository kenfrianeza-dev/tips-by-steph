import { redirect } from "next/navigation";
import { Container, ContainerHeader } from "@/app/_components/container";
import { verifySession } from "@/lib/auth";
import { ErrorCode, isAppErrorCode } from "@/lib/errors";
import { ReservationsService } from "@/domain/reservations/reservations.service";
import { ReservationsList } from "@/app/(admin)/admin/reservations/_components";

export const dynamic = "force-dynamic";

export default async function ReservationsPage() {
  const session = await verifySession();
  if (!session) return null;

  let items;
  try {
    items = await ReservationsService.list(session.permissions);
  } catch (error) {
    if (isAppErrorCode(error, ErrorCode.FORBIDDEN)) {
      redirect("/unauthorized");
    }
    throw error;
  }

  return (
    <Container className="space-y-4">
      <ContainerHeader
        title="Reservations"
        description="Review bookings and payment proofs."
      />
      <ReservationsList items={items} />
    </Container>
  );
}
