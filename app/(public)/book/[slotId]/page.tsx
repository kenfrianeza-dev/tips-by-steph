import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarClock } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/app/_components/ui/alert";
import { Button } from "@/app/_components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { prisma } from "@/lib/prisma";
import { canHoldSlot, formatSlotDate, formatSlotTime, isUuid } from "@/lib/booking-rules";
import { BookingProgress } from "../../_components/booking-progress";
import { BookingForm } from "./booking-form";

export const dynamic = "force-dynamic";

export default async function BookPage({ params }: { params: Promise<{ slotId: string }> }) {
  const { slotId } = await params;
  if (!isUuid(slotId)) notFound();

  const slot = await prisma.slot.findUnique({
    where: { id: slotId },
    include: {
      reservations: {
        where: { status: "PENDING" },
        select: { id: true },
      },
    },
  });
  if (!slot) notFound();

  const pending = slot.reservations.length;
  const full = !canHoldSlot(slot.booked, pending, slot.capacity);
  const held = pending > 0 && slot.booked < slot.capacity;
  const slotLabel = `${formatSlotDate(slot.date)} at ${formatSlotTime(slot.time)}`;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <BookingProgress step={2} />
      {full ? (
        <Card className="rounded-2xl border-border shadow-[0_18px_50px_-24px_rgba(51,11,11,0.28)]">
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="font-serif text-2xl font-semibold tracking-tight">
              This time is no longer open
            </CardTitle>
            <CardDescription>{slotLabel}</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
            <Alert>
              <CalendarClock />
              <AlertTitle>{held ? "Waiting for payment approval" : "Already booked"}</AlertTitle>
              <AlertDescription>
                {held
                  ? "That time is waiting for payment approval. Please choose another open slot."
                  : "That time is already full. Please choose another open slot."}
              </AlertDescription>
            </Alert>
          </CardContent>
          <CardFooter className="p-4 pt-0 sm:p-6 sm:pt-0">
            <Button asChild className="h-11 w-full">
              <Link href="/">Choose another time</Link>
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <BookingForm slotId={slot.id} slotLabel={slotLabel} />
      )}
    </div>
  );
}
