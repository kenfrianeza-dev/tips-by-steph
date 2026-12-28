import { redirect } from "next/navigation";
import { Container, ContainerHeader } from "@/app/_components/container";
import { Alert, AlertDescription, AlertTitle } from "@/app/_components/ui/alert";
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
import { verifySession } from "@/lib/auth";
import { ErrorCode, isAppErrorCode } from "@/lib/errors";
import { CalendarService } from "@/domain/calendar/calendar.service";
import { createSlot } from "./actions";
import { AddSlotButton } from "./add-slot-button";
import { PublishedTimes } from "./published-times";
import { RangeScheduler } from "./range-scheduler";

export const dynamic = "force-dynamic";

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await verifySession();
  if (!session) return null;

  const { error } = await searchParams;

  let slots;
  try {
    slots = await CalendarService.listSlots(session.permissions);
  } catch (caught) {
    if (isAppErrorCode(caught, ErrorCode.FORBIDDEN)) {
      redirect("/unauthorized");
    }
    throw caught;
  }

  return (
    <Container className="min-w-0 space-y-4 overflow-x-hidden">
      <ContainerHeader
        title="Availability"
        description="Publish a month of hours at once, or add a single time."
      />
      {error === "has-bookings" ? (
        <Alert variant="destructive">
          <AlertTitle>That time already has bookings</AlertTitle>
          <AlertDescription>Confirm the delete if you still want to remove this booked time.</AlertDescription>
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
        <CardHeader className="gap-1.5 p-4">
          <CardTitle className="leading-6">Add one time</CardTitle>
          <CardDescription className="leading-5">Use this for a single extra appointment.</CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <form action={createSlot} className="max-w-md">
            <FieldGroup className="gap-4">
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
              <AddSlotButton />
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      <Card className="min-w-0">
        <CardHeader className="gap-1.5 p-4">
          <CardTitle className="leading-6">Published times</CardTitle>
          <CardDescription className="leading-5">
            Pending payment holds count against a time until you approve or decline.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-w-0 p-4 pt-0">
          <PublishedTimes slots={slots} />
        </CardContent>
      </Card>
    </Container>
  );
}
