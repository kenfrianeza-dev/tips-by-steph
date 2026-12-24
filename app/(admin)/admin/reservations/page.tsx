import { prisma } from "@/lib/prisma";
import { formatDateTime, formatSlotDate, formatSlotTime } from "@/lib/booking-rules";
import { signProofUrl } from "@/lib/proof-storage";
import { ReservationsList } from "./reservations-list";

export const dynamic = "force-dynamic";

export default async function ReservationsPage() {
  const reservations = await prisma.reservation.findMany({
    include: { customer: true, slot: true },
    orderBy: { createdAt: "desc" },
  });
  const proofs = await Promise.all(reservations.map((item) => signProofUrl(item.proofUrl)));

  const items = reservations.map((reservation, index) => ({
    id: reservation.id,
    status: reservation.status,
    service: reservation.service,
    customer: {
      id: reservation.customer.id,
      name: reservation.customer.name,
      phone: reservation.customer.phone,
      email: reservation.customer.email,
    },
    scheduleLabel: `Scheduled on ${formatSlotDate(reservation.slot.date)} at ${formatSlotTime(reservation.slot.time)}`,
    createdLabel: `Created booking at ${formatDateTime(reservation.createdAt)}`,
    proofUrl: proofs[index] ?? null,
  }));

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
      <h1 className="text-2xl font-semibold tracking-tight">Reservations</h1>
      <ReservationsList items={items} />
    </div>
  );
}
