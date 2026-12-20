"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ComponentProps,
} from "react";
import Link from "next/link";
import { CalendarHeart } from "lucide-react";
import { Badge } from "@/app/_components/ui/badge";
import { Button } from "@/app/_components/ui/button";
import { Calendar, CalendarDayButton } from "@/app/_components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/app/_components/ui/empty";
import { Separator } from "@/app/_components/ui/separator";
import { cn } from "@/app/utils";
import {
  dateFromKey,
  localDateKey,
  type DayAvailability,
  type PublicDay,
  type PublicSlot,
} from "@/lib/availability";
import { formatSlotDate, formatSlotTime, parseSlotDate } from "@/lib/booking-rules";

const DayMapContext = createContext<Map<string, PublicDay>>(new Map());

const STATE_LABEL = {
  available: "Available",
  booked: "Booked",
} as const;

const STATUS_AVAILABLE =
  "border border-dusty bg-blush/40 text-rosewood hover:bg-blush/80 hover:text-rosewood active:bg-blush active:text-rosewood";
const STATUS_BOOKED = "border border-transparent bg-dusty/25 text-mauve";
const STATUS_SELECTED =
  "border border-transparent bg-rosewood text-white hover:bg-espresso hover:text-white active:bg-espresso active:text-white data-[selected-single=true]:bg-rosewood data-[selected-single=true]:text-white data-[selected-single=true]:hover:bg-espresso data-[selected-single=true]:hover:text-white data-[selected-single=true]:active:bg-espresso";

const LEGEND_BADGE = {
  available: "border border-dusty bg-blush/40 text-rosewood",
  booked: "border border-transparent bg-dusty/25 text-mauve",
} as const;

const SLOT_BADGE = {
  available: "border border-dusty bg-blush text-rosewood",
  booked: "border border-transparent bg-dusty/25 text-mauve",
} as const;

function publicStatus(state: DayAvailability | PublicSlot["state"]) {
  if (state === "available") return "available";
  if (state === "closed") return "closed";
  return "booked";
}

function AvailabilityDayButton({
  day,
  modifiers,
  className,
  ...props
}: ComponentProps<typeof CalendarDayButton>) {
  const days = useContext(DayMapContext);
  const info = days.get(localDateKey(day.date));
  const state = publicStatus(info?.state ?? "closed");
  const stateLabel =
    state !== "closed" && !modifiers.outside ? STATE_LABEL[state] : undefined;

  return (
    <CalendarDayButton
      day={day}
      modifiers={modifiers}
      className={cn(
        className,
        "min-w-0 overflow-hidden px-0.5 disabled:opacity-100! [&>span]:text-sm [&>span]:opacity-100",
        state === "available" && !modifiers.selected && STATUS_AVAILABLE,
        state === "booked" && STATUS_BOOKED,
        state === "closed" && "text-muted-foreground",
        modifiers.selected && STATUS_SELECTED,
      )}
      {...props}
      aria-label={
        stateLabel && props["aria-label"]
          ? `${props["aria-label"]}, ${stateLabel}`
          : props["aria-label"]
      }
    >
      <span>{day.date.getUTCDate()}</span>
    </CalendarDayButton>
  );
}

function firstOpenSlotId(day: PublicDay | undefined) {
  return day?.slots.find((slot) => slot.state === "available")?.id;
}

export function AvailabilityCalendar({ days }: { days: PublicDay[] }) {
  const daysByKey = useMemo(() => new Map(days.map((day) => [day.dateKey, day])), [days]);
  const firstAvailable = days.find((day) => day.state === "available");
  const [selectedKey, setSelectedKey] = useState<string | undefined>(firstAvailable?.dateKey);
  const [selectedSlotId, setSelectedSlotId] = useState<string | undefined>(
    firstOpenSlotId(firstAvailable),
  );

  const selected = selectedKey ? daysByKey.get(selectedKey) : undefined;
  const availableDates = days
    .filter((day) => day.state === "available")
    .map((day) => dateFromKey(day.dateKey));
  const bookedDates = days
    .filter((day) => publicStatus(day.state) === "booked")
    .map((day) => dateFromKey(day.dateKey));

  function selectDay(dateKey: string) {
    const day = daysByKey.get(dateKey);
    if (day?.state !== "available") return;
    setSelectedKey(dateKey);
    setSelectedSlotId(firstOpenSlotId(day));
  }

  return (
    <DayMapContext.Provider value={daysByKey}>
      <div className="flex min-w-0 flex-col gap-4">
        <Card className="overflow-hidden rounded-2xl border-border p-0">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="font-serif text-xl">Choose a day</CardTitle>
            <CardDescription>Select an available date below to view open time slots.</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center p-1.5 sm:p-2">
            <Calendar
              mode="single"
              timeZone="UTC"
              selected={selectedKey ? dateFromKey(selectedKey) : undefined}
              onSelect={(date) => {
                if (!date) return;
                selectDay(localDateKey(date));
              }}
              defaultMonth={firstAvailable ? dateFromKey(firstAvailable.dateKey) : new Date()}
              disabled={(date) => daysByKey.get(localDateKey(date))?.state !== "available"}
              modifiers={{
                available: availableDates,
                booked: bookedDates,
              }}
              classNames={{
                root: "w-full min-w-0",
                months: "relative flex w-full min-w-0 flex-col gap-4",
                month: "flex w-full min-w-0 flex-col gap-4",
                weekdays: "flex gap-1",
                week: "mt-1 flex w-full gap-1",
                today: "rounded-md bg-transparent text-muted-foreground",
                disabled: "opacity-100",
              }}
              className="w-full min-w-0 bg-transparent p-0 [--cell-size:--spacing(8)] sm:[--cell-size:--spacing(12)]"
              components={{ DayButton: AvailabilityDayButton }}
            />
          </CardContent>
          <CardFooter className="flex flex-wrap gap-1.5 p-4 pt-2">
            <Badge className={cn("normal-case tracking-normal", LEGEND_BADGE.available)}>
              Available
            </Badge>
            <Badge className={cn("normal-case tracking-normal", LEGEND_BADGE.booked)}>
              Booked
            </Badge>
          </CardFooter>
        </Card>

        {selected && selected.state === "available" ? (
          <Card className="rounded-2xl border-border animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="font-serif text-xl">
                {formatSlotDate(parseSlotDate(selected.dateKey) ?? dateFromKey(selected.dateKey))}
              </CardTitle>
              <CardDescription>Tap a time, then continue to your details.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 p-4 pt-0">
              <Separator />
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {selected.slots.map((slot) => {
                  const open = slot.state === "available";
                  const selectedSlot = selectedSlotId === slot.id;
                  const slotLabel = open ? STATE_LABEL.available : STATE_LABEL.booked;
                  return (
                    <Button
                      key={slot.id}
                      type="button"
                      variant={selectedSlot ? "default" : "outline"}
                      disabled={!open}
                      aria-pressed={selectedSlot}
                      aria-label={`${formatSlotTime(slot.time)}, ${slotLabel}`}
                      className={cn(
                        "h-auto min-h-11 flex-col gap-1 px-3 py-2",
                        open && !selectedSlot && STATUS_AVAILABLE,
                        selectedSlot && STATUS_SELECTED,
                        !open && cn(STATUS_BOOKED, "disabled:opacity-100"),
                      )}
                      onClick={() => {
                        if (open) setSelectedSlotId(slot.id);
                      }}
                    >
                      <span>{formatSlotTime(slot.time)}</span>
                      <Badge
                        variant="outline"
                        className={cn(
                          "normal-case tracking-normal",
                          SLOT_BADGE[open ? "available" : "booked"],
                        )}
                      >
                        {slotLabel}
                      </Badge>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              {selectedSlotId ? (
                <Button asChild className="h-11 w-full text-base">
                  <Link href={`/book/${selectedSlotId}`}>Continue</Link>
                </Button>
              ) : (
                <Button className="h-11 w-full text-base" disabled>
                  Continue
                </Button>
              )}
            </CardFooter>
          </Card>
        ) : (
          <Empty className="border border-dashed border-border bg-secondary/30 p-6">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <CalendarHeart />
              </EmptyMedia>
              <EmptyTitle>Pick an open day</EmptyTitle>
              <EmptyDescription>
                Select an available date below to view open time slots.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </div>
    </DayMapContext.Provider>
  );
}
