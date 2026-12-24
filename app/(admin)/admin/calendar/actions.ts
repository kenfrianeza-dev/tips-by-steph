"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Status } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { isSlotTime, isUuid, parseSlotDate } from "@/lib/booking-rules";
import {
  buildRangeDates,
  normalizeTimes,
  RANGE_MAX_DAYS,
} from "@/lib/availability";
import { idsForDeleteAll } from "./slot-delete";

async function requireUser() {
  const session = await verifySession();
  if (!session?.userId) redirect("/login");
  return session;
}

function revalidateCalendars() {
  revalidatePath("/admin/calendar");
  revalidatePath("/admin/reservations");
  revalidatePath("/");
}

const ACTIVE_BOOKING: Status[] = [Status.PENDING, Status.APPROVED];

async function deleteSlotsById(ids: string[], userId: string, action: string) {
  if (ids.length === 0) return;

  await prisma.$transaction(async (tx) => {
    await tx.reservation.deleteMany({ where: { slotId: { in: ids } } });
    await tx.slot.deleteMany({ where: { id: { in: ids } } });
    await tx.auditLog.create({
      data: {
        action,
        entity: "Slot",
        entityId: ids.length === 1 ? ids[0] : undefined,
        userId,
        meta: JSON.stringify({ ids, count: ids.length }),
      },
    });
  });
}

export async function createSlot(formData: FormData) {
  const session = await requireUser();
  const date = parseSlotDate(String(formData.get("date") || ""));
  const time = String(formData.get("time") || "").trim();
  const capacity = Number(formData.get("capacity") || 1);
  if (!date || !isSlotTime(time) || !Number.isInteger(capacity) || capacity < 1) {
    redirect("/admin/calendar?error=invalid");
  }

  const existing = await prisma.slot.findFirst({
    where: { date, time },
    select: { id: true },
  });
  if (existing) redirect("/admin/calendar?error=duplicate");

  await prisma.slot.create({ data: { date, time, capacity } });
  await prisma.auditLog.create({
    data: {
      action: "CREATE_SLOT",
      entity: "Slot",
      userId: session.userId,
      meta: JSON.stringify({ time, capacity }),
    },
  });
  revalidateCalendars();
}

export type RangeScheduleInput = {
  startKey: string;
  endKey: string;
  capacity: number;
  defaultTimes: string[];
  weekdays: string[];
  excludedDates: string[];
  overrides: Record<string, string[]>;
};

export async function createSlotsForRange(input: RangeScheduleInput) {
  const session = await requireUser();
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

  const existing = await prisma.slot.findMany({
    where: {
      date: { gte: start, lte: end },
    },
    select: { date: true, time: true },
  });
  const taken = new Set(
    existing.map((slot) => `${slot.date.toISOString().slice(0, 10)}T${slot.time}`),
  );

  const fresh = planned.filter(
    (slot) => !taken.has(`${slot.date.toISOString().slice(0, 10)}T${slot.time}`),
  );
  if (fresh.length > 0) {
    await prisma.slot.createMany({ data: fresh });
  }

  await prisma.auditLog.create({
    data: {
      action: "CREATE_SLOT_RANGE",
      entity: "Slot",
      userId: session.userId,
      meta: JSON.stringify({
        startKey: input.startKey,
        endKey: input.endKey,
        created: fresh.length,
        skipped: planned.length - fresh.length,
      }),
    },
  });
  revalidateCalendars();
  return { created: fresh.length, skipped: planned.length - fresh.length };
}

export async function deleteSlot(formData: FormData) {
  const session = await requireUser();
  const id = String(formData.get("id") || "");
  if (!isUuid(id)) redirect("/admin/calendar?error=invalid");

  const slot = await prisma.slot.findUnique({
    where: { id },
    select: {
      id: true,
      booked: true,
      reservations: {
        where: { status: { in: ACTIVE_BOOKING } },
        select: { id: true },
      },
    },
  });
  if (!slot) redirect("/admin/calendar?error=invalid");

  const hasBooking = slot.booked > 0 || slot.reservations.length > 0;
  if (hasBooking && formData.get("confirmBookings") !== "1") {
    redirect("/admin/calendar?error=has-bookings");
  }

  await deleteSlotsById([id], session.userId, "DELETE_SLOT");
  revalidateCalendars();
}

export async function deleteAllSlots(formData: FormData) {
  const session = await requireUser();
  const confirmedBookedIds = formData
    .getAll("bookedId")
    .map(String)
    .filter(isUuid);

  const slots = await prisma.slot.findMany({
    select: {
      id: true,
      booked: true,
      reservations: {
        where: { status: { in: ACTIVE_BOOKING } },
        select: { id: true },
      },
    },
  });

  const ids = idsForDeleteAll(
    slots.map((slot) => ({
      id: slot.id,
      booked: slot.booked,
      pending: slot.reservations.length,
    })),
    confirmedBookedIds,
  );

  await deleteSlotsById(ids, session.userId, "DELETE_SLOT_ALL");
  revalidateCalendars();
}
