import { notFound } from "next/navigation";
import { ShopShell } from "@/app/_components/shop-shell";
import { prisma } from "@/lib/prisma";
import { formatSlotDate, isUuid } from "@/lib/booking-rules";

export const dynamic = "force-dynamic";

const labels = {
  PENDING: "Waiting for confirmation",
  APPROVED: "Confirmed",
  DECLINED: "Declined",
} as const;

export default async function StatusPage({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  if (!isUuid(ref)) notFound();

  const reservation = await prisma.reservation.findUnique({
    where: { id: ref },
    include: { customer: true, slot: true },
  });
  if (!reservation) notFound();

  return (
    <ShopShell>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight">Booking status</h1>
        <dl className="space-y-3 rounded-xl border p-4 text-sm">
          <div>
            <dt className="text-muted-foreground">Status</dt>
            <dd className="text-base font-medium">{labels[reservation.status]}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Name</dt>
            <dd>{reservation.customer.name}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">When</dt>
            <dd>
              {formatSlotDate(reservation.slot.date)} at {reservation.slot.time}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Service</dt>
            <dd>{reservation.service}</dd>
          </div>
        </dl>
      </div>
    </ShopShell>
  );
}
