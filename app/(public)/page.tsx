import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatSlotDate, slotDateKey } from "@/lib/booking-rules";

export const dynamic = "force-dynamic";

export default async function LandingPage() {
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);

  const slots = await prisma.slot.findMany({
    where: { date: { gte: start } },
    orderBy: [{ date: "asc" }, { time: "asc" }],
  });
  const open = slots.filter((slot) => slot.booked < slot.capacity);

  const groups = new Map<string, typeof open>();
  for (const slot of open) {
    const key = slotDateKey(slot.date);
    const list = groups.get(key) ?? [];
    list.push(slot);
    groups.set(key, list);
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Book a visit</h1>
        <p className="text-sm text-muted-foreground">Choose an open time. No account needed.</p>
      </div>

      {open.length === 0 ? (
        <p className="rounded-xl border px-4 py-6 text-sm text-muted-foreground">No open times yet.</p>
      ) : (
        <div className="space-y-5">
          {[...groups.entries()].map(([key, daySlots]) => (
            <section key={key} className="space-y-2">
              <h2 className="text-sm font-medium">{formatSlotDate(daySlots[0].date)}</h2>
              <ul className="space-y-2">
                {daySlots.map((slot) => (
                  <li key={slot.id}>
                    <Link
                      href={`/book/${slot.id}`}
                      className="flex min-h-14 items-center justify-between rounded-xl border px-4 py-3"
                    >
                      <span className="font-medium">{slot.time}</span>
                      <span className="text-sm text-muted-foreground">
                        {slot.capacity - slot.booked} open
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
