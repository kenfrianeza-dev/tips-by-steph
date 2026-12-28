import { AppError } from "@/lib/errors";
import { isSlotTime, isUuid, parseSlotDate } from "@/lib/booking-rules";
import {
  buildRangeDates,
  normalizeTimes,
  RANGE_MAX_DAYS,
} from "@/lib/availability";
import { idsForDeleteAll } from "@/domain/calendar/slot-delete";
import { CalendarPolicy } from "@/domain/calendar/calendar.policy";
import { CalendarRepo } from "@/domain/calendar/calendar.repo";

export type RangeScheduleInput = {
  startKey: string;
  endKey: string;
  capacity: number;
  defaultTimes: string[];
  weekdays: string[];
  excludedDates: string[];
  overrides: Record<string, string[]>;
};

export const CalendarService = {
  async listSlots(userPermissions: string[]) {
    if (!CalendarPolicy.view(userPermissions)) {
      throw AppError.forbidden("You do not have permission to view the calendar.");
    }
    const slots = await CalendarRepo.listSlots();
    return slots.map((slot) => ({
      id: slot.id,
      date: slot.date.toISOString(),
      time: slot.time,
      booked: slot.booked,
      capacity: slot.capacity,
      pending: slot.reservations.length,
    }));
  },

  async createSlot(
    userPermissions: string[],
    userId: string,
    input: { date: string; time: string; capacity: number },
  ) {
    if (!CalendarPolicy.create(userPermissions)) {
      throw AppError.forbidden("You do not have permission to publish appointment times.");
    }

    const date = parseSlotDate(input.date);
    const time = input.time.trim();
    const capacity = Number(input.capacity);
    if (!date || !isSlotTime(time) || !Number.isInteger(capacity) || capacity < 1) {
      throw AppError.badRequest("invalid");
    }

    const existing = await CalendarRepo.findByDateTime(date, time);
    if (existing) throw AppError.conflict("duplicate");

    await CalendarRepo.createSlot({ date, time, capacity }, userId);
  },

  async createSlotsForRange(
    userPermissions: string[],
    userId: string,
    input: RangeScheduleInput,
  ) {
    if (!CalendarPolicy.create(userPermissions)) {
      throw AppError.forbidden("You do not have permission to publish appointment times.");
    }

    const start = parseSlotDate(input.startKey);
    const end = parseSlotDate(input.endKey);
    const capacity = Number(input.capacity);
    const defaultTimes = normalizeTimes(input.defaultTimes);

    if (
      !start ||
      !end ||
      start > end ||
      !Number.isInteger(capacity) ||
      capacity < 1 ||
      defaultTimes.length === 0 ||
      defaultTimes.some((time) => !isSlotTime(time))
    ) {
      return { error: "Check the date range, times, and capacity." };
    }

    const dates = buildRangeDates({
      startKey: input.startKey,
      endKey: input.endKey,
      weekdays: input.weekdays,
      excludedDates: input.excludedDates,
    });
    if (dates.length === 0) {
      return { error: "No dates remain in that range after exclusions." };
    }
    if (dates.length > RANGE_MAX_DAYS) {
      return { error: `Choose a range of ${RANGE_MAX_DAYS} days or fewer.` };
    }

    const planned: Array<{ date: Date; time: string; capacity: number }> = [];
    for (const dateKey of dates) {
      const date = parseSlotDate(dateKey);
      if (!date) continue;
      const times = normalizeTimes(input.overrides[dateKey] ?? defaultTimes);
      if (times.length === 0 || times.some((time) => !isSlotTime(time))) {
        return { error: `Check the times for ${dateKey}.` };
      }
      for (const time of times) {
        planned.push({ date, time, capacity });
      }
    }

    const existing = await CalendarRepo.findSlotsInRange(start, end);
    const taken = new Set(
      existing.map((slot) => `${slot.date.toISOString().slice(0, 10)}T${slot.time}`),
    );

    const fresh = planned.filter(
      (slot) => !taken.has(`${slot.date.toISOString().slice(0, 10)}T${slot.time}`),
    );

    await CalendarRepo.createManySlots(fresh, userId, {
      startKey: input.startKey,
      endKey: input.endKey,
      created: fresh.length,
      skipped: planned.length - fresh.length,
    });
    return { created: fresh.length, skipped: planned.length - fresh.length };
  },

  async deleteSlot(
    userPermissions: string[],
    userId: string,
    id: string,
    confirmBookings: boolean,
  ) {
    if (!CalendarPolicy.delete(userPermissions)) {
      throw AppError.forbidden("You do not have permission to delete appointment times.");
    }
    if (!isUuid(id)) throw AppError.badRequest("invalid");

    const slot = await CalendarRepo.findSlotForDelete(id);
    if (!slot) throw AppError.badRequest("invalid");

    const hasBooking = slot.booked > 0 || slot.reservations.length > 0;
    if (hasBooking && !confirmBookings) {
      throw AppError.conflict("has-bookings");
    }

    await CalendarRepo.deleteSlotsById([id], userId, "DELETE_SLOT");
  },

  async deleteAllSlots(
    userPermissions: string[],
    userId: string,
    confirmedBookedIds: string[],
  ) {
    if (!CalendarPolicy.delete(userPermissions)) {
      throw AppError.forbidden("You do not have permission to delete appointment times.");
    }

    const slots = await CalendarRepo.listSlotsForDeleteAll();
    const ids = idsForDeleteAll(
      slots.map((slot) => ({
        id: slot.id,
        booked: slot.booked,
        pending: slot.reservations.length,
      })),
      confirmedBookedIds.filter(isUuid),
    );

    await CalendarRepo.deleteSlotsById(ids, userId, "DELETE_SLOT_ALL");
  },
};
