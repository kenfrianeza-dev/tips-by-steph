import {
  canBookSlot,
  canHoldSlot,
  parseSlotDate,
  slotDateKey,
} from "@/lib/booking-rules";

export const RANGE_MAX_DAYS = 62;
export const WEEKDAY_VALUES = ["0", "1", "2", "3", "4", "5", "6"] as const;

export type DayAvailability = "available" | "pending" | "booked" | "closed";

export type SlotOccupancy = {
  booked: number;
  pending: number;
  capacity: number;
};

export type PublicSlot = {
  id: string;
  dateKey: string;
  time: string;
  open: number;
  state: Exclude<DayAvailability, "closed">;
};

export type PublicDay = {
  dateKey: string;
  state: DayAvailability;
  slots: PublicSlot[];
};

export function localDateKey(date: Date) {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function dateFromKey(dateKey: string) {
  return new Date(`${dateKey}T12:00:00.000Z`);
}

export function slotState(slot: SlotOccupancy): Exclude<DayAvailability, "closed"> {
  if (canHoldSlot(slot.booked, slot.pending, slot.capacity)) return "available";
  if (slot.pending > 0 && canBookSlot(slot.booked, slot.capacity)) return "pending";
  return "booked";
}

export function dayAvailability(slots: SlotOccupancy[]): DayAvailability {
  if (slots.length === 0) return "closed";
  if (slots.some((slot) => slotState(slot) === "available")) return "available";
  if (slots.some((slot) => slotState(slot) === "pending")) return "pending";
  return "booked";
}

export function eachDateKey(startKey: string, endKey: string) {
  const start = parseSlotDate(startKey);
  const end = parseSlotDate(endKey);
  if (!start || !end || start > end) return [];

  const keys: string[] = [];
  const cursor = new Date(start);
  while (cursor <= end) {
    keys.push(slotDateKey(cursor));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    if (keys.length > RANGE_MAX_DAYS) return [];
  }
  return keys;
}

export function weekdayFromKey(dateKey: string) {
  const date = parseSlotDate(dateKey);
  if (!date) return null;
  return String(date.getUTCDay());
}

export function buildRangeDates(input: {
  startKey: string;
  endKey: string;
  weekdays: string[];
  excludedDates: string[];
}) {
  const allowed = new Set(input.weekdays);
  const excluded = new Set(input.excludedDates);
  return eachDateKey(input.startKey, input.endKey).filter((key) => {
    const weekday = weekdayFromKey(key);
    return weekday !== null && allowed.has(weekday) && !excluded.has(key);
  });
}

export function normalizeTimes(times: string[]) {
  return [...new Set(times.map((time) => time.trim()).filter(Boolean))].sort();
}
