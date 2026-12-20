import { prisma } from "@/lib/prisma";
import { formatSlotDate } from "@/lib/booking-rules";
import { Button } from "@/app/_components/ui/button";
import { Input } from "@/app/_components/ui/input";
import { createSlot, deleteSlot } from "./actions";

export const dynamic = "force-dynamic";

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const slots = await prisma.slot.findMany({
    orderBy: [{ date: "asc" }, { time: "asc" }],
  });

  return (
    <div className="space-y-6 p-4">
      <h1 className="text-2xl font-semibold tracking-tight">Availability</h1>
      {error === "has-bookings" ? (
        <p className="text-sm text-destructive">That time already has bookings.</p>
      ) : null}
      {error === "invalid" ? <p className="text-sm text-destructive">Check the date, time, and capacity.</p> : null}
      <form action={createSlot} className="grid max-w-md gap-3">
        <Input type="date" name="date" required />
        <Input type="time" name="time" required />
        <Input type="number" name="capacity" min={1} defaultValue={1} required />
        <Button type="submit" className="h-14">
          Add slot
        </Button>
      </form>
      <ul className="max-w-md space-y-2">
        {slots.map((slot) => (
          <li key={slot.id} className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3">
            <div className="text-sm">
              <p className="font-medium">
                {formatSlotDate(slot.date)} · {slot.time}
              </p>
              <p className="text-muted-foreground">
                {slot.booked}/{slot.capacity} booked
              </p>
            </div>
            <form action={deleteSlot}>
              <input type="hidden" name="id" value={slot.id} />
              <Button type="submit" variant="outline">
                Delete
              </Button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
