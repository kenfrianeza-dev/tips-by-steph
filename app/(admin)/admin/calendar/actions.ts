"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isUuid } from "@/lib/booking-rules";
import { AppError, ErrorCode, isAppError, isAppErrorCode } from "@/lib/errors";
import { requireAdmin } from "@/lib/admin-api";
import { CalendarService } from "@/domain/calendar/calendar.service";

export type RangeScheduleInput = {
  startKey: string;
  endKey: string;
  capacity: number;
  defaultTimes: string[];
  weekdays: string[];
  excludedDates: string[];
  overrides: Record<string, string[]>;
};

async function requireUser() {
  return requireAdmin();
}

function revalidateCalendars() {
  revalidatePath("/admin/calendar");
  revalidatePath("/admin/reservations");
  revalidatePath("/");
}

function redirectCalendarError(error: unknown): never {
  if (isAppErrorCode(error, ErrorCode.FORBIDDEN)) redirect("/unauthorized");
  if (isAppError(error)) {
    if (error.message === "duplicate") redirect("/admin/calendar?error=duplicate");
    if (error.message === "has-bookings") redirect("/admin/calendar?error=has-bookings");
    redirect("/admin/calendar?error=invalid");
  }
  throw error;
}

export async function createSlot(formData: FormData) {
  const session = await requireUser();
  if (!session) return;
  try {
    await CalendarService.createSlot(session.permissions, session.userId, {
      date: String(formData.get("date") || ""),
      time: String(formData.get("time") || ""),
      capacity: Number(formData.get("capacity") || 1),
    });
  } catch (error) {
    redirectCalendarError(error);
  }
  revalidateCalendars();
}

export async function createSlotsForRange(input: RangeScheduleInput) {
  const session = await requireAdmin();
  if (!session) {
    return { error: "Your session has expired. Sign in again to continue." };
  }
  try {
    const result = await CalendarService.createSlotsForRange(
      session.permissions,
      session.userId,
      input,
    );
    revalidateCalendars();
    return result;
  } catch (error) {
    if (isAppErrorCode(error, ErrorCode.FORBIDDEN)) {
      return { error: "You do not have permission to publish appointment times." };
    }
    throw error;
  }
}

export async function deleteSlot(formData: FormData) {
  const session = await requireUser();
  if (!session) return;
  try {
    await CalendarService.deleteSlot(
      session.permissions,
      session.userId,
      String(formData.get("id") || ""),
      formData.get("confirmBookings") === "1",
    );
  } catch (error) {
    redirectCalendarError(error);
  }
  revalidateCalendars();
}

export async function deleteAllSlots(formData: FormData) {
  const session = await requireUser();
  if (!session) return;
  const confirmedBookedIds = formData
    .getAll("bookedId")
    .map(String)
    .filter(isUuid);

  try {
    await CalendarService.deleteAllSlots(
      session.permissions,
      session.userId,
      confirmedBookedIds,
    );
  } catch (error) {
    if (error instanceof AppError && error.code === ErrorCode.FORBIDDEN) {
      redirect("/unauthorized");
    }
    throw error;
  }
  revalidateCalendars();
}
