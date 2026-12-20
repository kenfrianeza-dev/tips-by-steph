import { prisma } from "@/lib/prisma";
import { formatSlotDate, formatSlotTime } from "@/lib/booking-rules";
import { Alert, AlertDescription, AlertTitle } from "@/app/_components/ui/alert";
import { Badge } from "@/app/_components/ui/badge";
import { Button } from "@/app/_components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/app/_components/ui/field";
import { Input } from "@/app/_components/ui/input";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/app/_components/ui/empty";
import { createSlot, deleteSlot } from "./actions";
import { RangeScheduler } from "./range-scheduler";

export const dynamic = "force-dynamic";

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const slots = await prisma.slot.findMany({
    include: {
      reservations: {
        where: { status: "PENDING" },
        select: { id: true },
      },
    },
    orderBy: [{ date: "asc" }, { time: "asc" }],
  });

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Availability</h1>
        <p className="text-sm text-muted-foreground">
          Publish a month of hours at once, or add a single time.
        </p>
      </div>
      {error === "has-bookings" ? (
        <Alert variant="destructive">
          <AlertTitle>That time already has bookings</AlertTitle>
          <AlertDescription>Decline or finish those reservations before deleting the slot.</AlertDescription>
        </Alert>
      ) : null}
      {error === "invalid" ? (
        <Alert variant="destructive">
          <AlertTitle>Check the date, time, and capacity</AlertTitle>
          <AlertDescription>Use a valid date, a time like 10:00 AM, and at least one seat.</AlertDescription>
        </Alert>
      ) : null}
      {error === "duplicate" ? (
        <Alert variant="destructive">
          <AlertTitle>That time is already open</AlertTitle>
          <AlertDescription>Pick another hour, or edit the existing slot.</AlertDescription>
        </Alert>
      ) : null}

      <RangeScheduler />

      <Card>
        <CardHeader>
          <CardTitle>Add one time</CardTitle>
          <CardDescription>Use this for a single extra appointment.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={createSlot} className="max-w-md">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="slot-date">Date</FieldLabel>
                <Input id="slot-date" type="date" name="date" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="slot-time">Time</FieldLabel>
                <Input id="slot-time" type="time" name="time" lang="en-US" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="slot-capacity">Capacity</FieldLabel>
                <Input id="slot-capacity" type="number" name="capacity" min={1} defaultValue={1} required />
              </Field>
              <Button type="submit" className="h-12">
                Add slot
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Published times</CardTitle>
          <CardDescription>Pending payment holds count against a time until you approve or decline.</CardDescription>
        </CardHeader>
        <CardContent>
          {slots.length === 0 ? (
            <Empty className="border border-dashed">
              <EmptyHeader>
                <EmptyTitle>No times published yet</EmptyTitle>
                <EmptyDescription>Open a date range above to fill the booking calendar.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <ul className="flex flex-col gap-2">
              {slots.map((slot) => {
                const pending = slot.reservations.length;
                return (
                  <li key={slot.id} className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3">
                    <div className="flex flex-col gap-1 text-sm">
                      <p className="font-medium">
                        {formatSlotDate(slot.date)} · {formatSlotTime(slot.time)}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="normal-case tracking-normal">
                          {slot.booked}/{slot.capacity} booked
                        </Badge>
                        {pending > 0 ? (
                          <Badge variant="secondary" className="normal-case tracking-normal">
                            {pending} waiting for payment
                          </Badge>
                        ) : null}
                      </div>
                    </div>
                    <form action={deleteSlot}>
                      <input type="hidden" name="id" value={slot.id} />
                      <Button type="submit" variant="outline">
                        Delete
                      </Button>
                    </form>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
