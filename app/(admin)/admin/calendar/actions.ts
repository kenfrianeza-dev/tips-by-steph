"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { isUuid, parseSlotDate } from "@/lib/booking-rules";

async function requireUser() {
  const session = await verifySession();
  if (!session?.userId) redirect("/login");
  return session;
}

export async function createSlot(formData: FormData) {
  const session = await requireUser();
  const date = parseSlotDate(String(formData.get("date") || ""));
  const time = String(formData.get("time") || "").trim();
  const capacity = Number(formData.get("capacity") || 1);
  if (!date || !time || !Number.isInteger(capacity) || capacity < 1) {
    redirect("/admin/calendar?error=invalid");
  }

  await prisma.slot.create({ data: { date, time, capacity } });
  await prisma.auditLog.create({
    data: {
      action: "CREATE_SLOT",
      entity: "Slot",
      userId: session.userId,
      meta: JSON.stringify({ time, capacity }),
    },
  });
  revalidatePath("/admin/calendar");
  revalidatePath("/");
}

export async function deleteSlot(formData: FormData) {
  const session = await requireUser();
  const id = String(formData.get("id") || "");
  if (!isUuid(id)) redirect("/admin/calendar?error=invalid");

  const bookings = await prisma.reservation.count({ where: { slotId: id } });
  if (bookings > 0) redirect("/admin/calendar?error=has-bookings");

  const slot = await prisma.slot.delete({ where: { id } });
  await prisma.auditLog.create({
    data: {
      action: "DELETE_SLOT",
      entity: "Slot",
      entityId: id,
      userId: session.userId,
      meta: JSON.stringify({ time: slot.time }),
    },
  });
  revalidatePath("/admin/calendar");
  revalidatePath("/");
}
