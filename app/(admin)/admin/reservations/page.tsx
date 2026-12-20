import { prisma } from "@/lib/prisma";
import { formatSlotDate } from "@/lib/booking-rules";
import { signProofUrl } from "@/lib/proof-storage";
import { ReservationActions } from "./reservation-actions";

export const dynamic = "force-dynamic";

export default async function ReservationsPage() {
  const reservations = await prisma.reservation.findMany({
    include: { customer: true, slot: true },
    orderBy: { createdAt: "desc" },
  });
  const proofs = await Promise.all(reservations.map((item) => signProofUrl(item.proofUrl)));

  return (
    <div className="space-y-4 p-4">
      <h1 className="text-2xl font-semibold tracking-tight">Reservations</h1>
      {reservations.length === 0 ? (
        <p className="text-sm text-muted-foreground">No bookings yet.</p>
      ) : (
        <ul className="grid max-w-xl gap-4">
          {reservations.map((reservation, index) => (
            <li key={reservation.id} className="space-y-3 rounded-xl border p-4">
              <div className="space-y-1 text-sm">
                <p className="text-base font-medium">{reservation.customer.name}</p>
                <p>{reservation.customer.phone}</p>
                <p>{reservation.customer.email}</p>
                <p>
                  {formatSlotDate(reservation.slot.date)} at {reservation.slot.time}
                </p>
                <p>{reservation.service}</p>
                <p className="font-medium">{reservation.status}</p>
              </div>
              {proofs[index] ? (
                <img
                  src={proofs[index]}
                  alt="GCash payment proof"
                  className="w-full rounded-md"
                />
              ) : (
                <p className="text-sm text-muted-foreground">Proof unavailable</p>
              )}
              <ReservationActions id={reservation.id} status={reservation.status} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
