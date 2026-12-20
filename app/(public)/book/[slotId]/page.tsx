import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatSlotDate, isUuid } from "@/lib/booking-rules";
import { BookingForm } from "./booking-form";

export const dynamic = "force-dynamic";

export default async function BookPage({ params }: { params: Promise<{ slotId: string }> }) {
  const { slotId } = await params;
  if (!isUuid(slotId)) notFound();

  const slot = await prisma.slot.findUnique({ where: { id: slotId } });
  if (!slot) notFound();

  const full = slot.booked >= slot.capacity;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Your details</h1>
        <p className="text-sm text-muted-foreground">
          {formatSlotDate(slot.date)} at {slot.time}
        </p>
      </div>
      {full ? (
        <p className="rounded-xl border px-4 py-6 text-sm">That time is already full.</p>
      ) : (
        <BookingForm slotId={slot.id} />
      )}
    </div>
  );
}
