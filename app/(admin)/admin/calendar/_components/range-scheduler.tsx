"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { CalendarPlusIcon, CheckIcon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { toast } from "sonner";
import { Alert, AlertDescription, AlertTitle } from "@/app/_components/ui/alert";
import { Badge } from "@/app/_components/ui/badge";
import { Button } from "@/app/_components/ui/button";
import { Calendar } from "@/app/_components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { Checkbox } from "@/app/_components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/app/_components/ui/field";
import { Input } from "@/app/_components/ui/input";
import { Spinner } from "@/app/_components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "@/app/_components/ui/toggle-group";
import {
  buildRangeDates,
  dateFromKey,
  localDateKey,
  normalizeTimes,
  RANGE_MAX_DAYS,
  WEEKDAY_VALUES,
} from "@/lib/availability";
import { formatSlotTime, isSlotTime } from "@/lib/booking-rules";
import { createSlotsForRange } from "@/app/(admin)/admin/calendar/actions";

const WEEKDAYS = [
  { value: "0", label: "Sun" },
  { value: "1", label: "Mon" },
  { value: "2", label: "Tue" },
  { value: "3", label: "Wed" },
  { value: "4", label: "Thu" },
  { value: "5", label: "Fri" },
  { value: "6", label: "Sat" },
];

const DEFAULT_TIMES = ["10:00", "13:00", "16:00"];

export function RangeScheduler() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [range, setRange] = useState<DateRange | undefined>();
  const [defaultTimes, setDefaultTimes] = useState<string[]>(DEFAULT_TIMES);
  const [draftTime, setDraftTime] = useState("10:00");
  const [capacity, setCapacity] = useState(1);
  const [weekdays, setWeekdays] = useState<string[]>([...WEEKDAY_VALUES]);
  const [excludedDates, setExcludedDates] = useState<string[]>([]);
  const [overrides, setOverrides] = useState<Record<string, string[]>>({});
  const [editingDate, setEditingDate] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  const startKey = range?.from ? localDateKey(range.from) : "";
  const endKey = range?.to ? localDateKey(range.to) : range?.from ? localDateKey(range.from) : "";

  const previewDates = useMemo(() => {
    if (!startKey || !endKey) return [];
    return buildRangeDates({
      startKey,
      endKey,
      weekdays,
      excludedDates: [],
    });
  }, [startKey, endKey, weekdays]);

  const publishDates = previewDates.filter((key) => !excludedDates.includes(key));

  useEffect(() => {
    if (!message && !error) return;
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [message, error]);

  function addDefaultTime() {
    if (!isSlotTime(draftTime)) {
      setError("Enter a time like 10:00 AM.");
      return;
    }
    if (defaultTimes.includes(draftTime)) {
      toast.error("Time already added", {
        description: `${formatSlotTime(draftTime)} is already in the list.`,
      });
      return;
    }
    setDefaultTimes((current) => normalizeTimes([...current, draftTime]));
    setError("");
  }

  function addOverrideTime(dateKey: string) {
    const input = document.getElementById(`override-${dateKey}`) as HTMLInputElement | null;
    const next = input?.value ?? "";
    if (!isSlotTime(next)) return;
    const times = timesFor(dateKey);
    if (times.includes(next)) {
      toast.error("Time already added", {
        description: `${formatSlotTime(next)} is already in the list.`,
      });
      return;
    }
    updateOverride(dateKey, [...times, next]);
  }

  function toggleExcluded(dateKey: string, excluded: boolean) {
    setExcludedDates((current) =>
      excluded ? [...new Set([...current, dateKey])] : current.filter((key) => key !== dateKey),
    );
  }

  function timesFor(dateKey: string) {
    return overrides[dateKey] ?? defaultTimes;
  }

  function updateOverride(dateKey: string, times: string[]) {
    setOverrides((current) => ({ ...current, [dateKey]: normalizeTimes(times) }));
  }

  function publish() {
    if (!startKey || !endKey) {
      setError("Select a start and end date.");
      return;
    }
    setError("");
    setMessage("");
    startTransition(async () => {
      const result = await createSlotsForRange({
        startKey,
        endKey,
        capacity,
        defaultTimes,
        weekdays,
        excludedDates,
        overrides,
      });
      if (result.error) {
        setError(result.error);
        return;
      }
      setMessage(
        `Opened ${result.created} time${result.created === 1 ? "" : "s"}${
          result.skipped ? ` and skipped ${result.skipped} already on the calendar` : ""
        }.`,
      );
      router.refresh();
    });
  }

  return (
    <Card>
      <CardHeader className="gap-1.5 p-4">
        <CardTitle className="leading-6">Open a date range</CardTitle>
        <CardDescription className="leading-5">
          Pick the first and last day, set the daily times, then exclude or edit any date before publishing.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 p-4 pt-0">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
          <Calendar
            mode="range"
            selected={range}
            onSelect={setRange}
            numberOfMonths={1}
            disabled={{ before: new Date(new Date().setUTCHours(0, 0, 0, 0)) }}
            timeZone="UTC"
            className="mx-auto w-full max-w-sm shrink-0 rounded-lg border p-2 sm:max-w-md sm:p-3 [--cell-size:--spacing(11)] lg:mx-0 lg:w-[calc(var(--cell-size)*7+1.5rem+2px)] lg:max-w-none lg:[--cell-size:--spacing(10)] [&_button:disabled]:opacity-100!"
            classNames={{
              root: "mx-auto w-full max-w-sm shrink-0 sm:max-w-md lg:mx-0 lg:w-[calc(var(--cell-size)*7+1.5rem+2px)] lg:max-w-none",
              months: "relative flex w-full flex-col gap-3",
              month: "flex w-full flex-col gap-3",
            }}
          />
          <FieldGroup className="min-w-0 flex-1 gap-4">
            <Field>
              <FieldLabel>Selected range</FieldLabel>
              <p className="text-sm leading-5 text-muted-foreground">
                {range?.from
                  ? `${format(range.from, "MMM d, yyyy")}${
                      range.to ? ` – ${format(range.to, "MMM d, yyyy")}` : ""
                    }`
                  : "Choose a start date, then an end date."}
              </p>
              <FieldDescription className="leading-5">Ranges can cover up to {RANGE_MAX_DAYS} days.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="range-capacity">Seats per time</FieldLabel>
              <Input
                id="range-capacity"
                type="number"
                min={1}
                value={capacity}
                onChange={(event) => setCapacity(Number(event.target.value) || 1)}
              />
            </Field>
            <FieldSet className="gap-3">
              <FieldLegend variant="label">Days of the week</FieldLegend>
              <ToggleGroup
                type="multiple"
                variant="outline"
                value={weekdays}
                onValueChange={(value) => {
                  if (value.length > 0) setWeekdays(value);
                }}
                className="flex-wrap justify-start"
              >
                {WEEKDAYS.map((day) => (
                  <ToggleGroupItem key={day.value} value={day.value} aria-label={day.label}>
                    {day.label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </FieldSet>
            <FieldSet className="gap-3">
              <FieldLegend variant="label">Default daily times</FieldLegend>
              <div className="flex flex-wrap gap-2">
                {defaultTimes.map((time) => (
                  <Badge key={time} variant="secondary" className="gap-1 normal-case tracking-normal">
                    {formatSlotTime(time)}
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-5"
                      onClick={() =>
                        setDefaultTimes((current) => current.filter((item) => item !== time))
                      }
                      aria-label={`Remove ${formatSlotTime(time)}`}
                    >
                      <Trash2Icon data-icon="inline-start" />
                    </Button>
                  </Badge>
                ))}
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Input
                  type="time"
                  lang="en-US"
                  value={draftTime}
                  onChange={(event) => setDraftTime(event.target.value)}
                  aria-label="Add a default time"
                  className="sm:flex-1"
                />
                <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={addDefaultTime}>
                  <PlusIcon data-icon="inline-start" />
                  Add time
                </Button>
              </div>
            </FieldSet>
          </FieldGroup>
        </div>

        {previewDates.length > 0 ? (
          <FieldSet className="gap-3">
            <FieldLegend variant="label">Dates in this range</FieldLegend>
            <FieldDescription className="leading-5">
              Uncheck a date to skip it, or edit that day’s times without changing the rest of the range.
            </FieldDescription>
            <ul className="flex max-h-112 flex-col gap-4 overflow-y-auto">
              {previewDates.map((dateKey) => {
                const excluded = excludedDates.includes(dateKey);
                const times = timesFor(dateKey);
                return (
                  <li key={dateKey} className="rounded-lg border p-3">
                    <div className="flex items-center justify-between gap-3">
                      <Field orientation="horizontal" data-disabled={excluded || undefined}>
                        <Checkbox
                          id={`include-${dateKey}`}
                          checked={!excluded}
                          onCheckedChange={(checked) => toggleExcluded(dateKey, checked !== true)}
                        />
                        <FieldLabel htmlFor={`include-${dateKey}`} className="font-normal leading-5">
                          {format(dateFromKey(dateKey), "EEE, MMM d")}
                        </FieldLabel>
                      </Field>
                      <Button
                        type="button"
                        variant="secondary"
                        className="shrink-0"
                        onClick={() => setEditingDate(editingDate === dateKey ? null : dateKey)}
                      >
                        {editingDate === dateKey ? (
                          <>
                            <CheckIcon data-icon="inline-start" />
                            Done
                          </>
                        ) : (
                          <>
                            <PencilIcon data-icon="inline-start" />
                            Edit
                          </>
                        )}
                      </Button>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {times.map((time) => (
                        <Badge key={time} variant="outline" className="normal-case tracking-normal">
                          {formatSlotTime(time)}
                        </Badge>
                      ))}
                    </div>
                    {editingDate === dateKey ? (
                      <div className="mt-3 flex flex-col gap-2">
                        <div className="flex flex-wrap gap-2">
                          {times.map((time) => (
                            <Button
                              key={time}
                              type="button"
                              variant="outline"
                              aria-label={`Remove ${formatSlotTime(time)}`}
                              onClick={() =>
                                updateOverride(
                                  dateKey,
                                  times.filter((item) => item !== time),
                                )
                              }
                            >
                              <Trash2Icon data-icon="inline-start" />
                              {formatSlotTime(time)}
                            </Button>
                          ))}
                        </div>
                        <div className="flex flex-col gap-2 sm:flex-row">
                          <Input
                            type="time"
                            lang="en-US"
                            defaultValue={times[0] ?? "10:00"}
                            id={`override-${dateKey}`}
                            aria-label={`Add a time for ${dateKey}`}
                            className="sm:flex-1"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            className="w-full sm:w-auto"
                            onClick={() => addOverrideTime(dateKey)}
                          >
                            <PlusIcon data-icon="inline-start" />
                            Add time
                          </Button>
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </FieldSet>
        ) : null}

        {error || message ? (
          <div ref={resultRef}>
            {error ? (
              <Alert variant="destructive">
                <AlertTitle>Could not publish this range</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : (
              <Alert variant="success">
                <AlertTitle>Schedule updated</AlertTitle>
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            )}
          </div>
        ) : null}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          type="button"
          className="w-full sm:w-auto"
          disabled={pending || publishDates.length === 0 || defaultTimes.length === 0}
          onClick={publish}
        >
          {pending ? <Spinner data-icon="inline-start" /> : <CalendarPlusIcon data-icon="inline-start" />}
          {pending ? "Publishing…" : `Publish ${publishDates.length} day${publishDates.length === 1 ? "" : "s"}`}
        </Button>
      </CardFooter>
    </Card>
  );
}
