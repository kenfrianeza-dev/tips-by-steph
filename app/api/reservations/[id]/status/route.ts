import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { csrfRejection, requireAdmin } from "@/lib/admin-api";
import { writeAudit } from "@/lib/audit";
import { canBookSlot, isUuid } from "@/lib/booking-rules";

export const dynamic = "force-dynamic";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const blocked = csrfRejection(req);
  if (blocked) return blocked;
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  if (!isUuid(id)) {
    return NextResponse.json({ error: "Reservation not found" }, { status: 404 });
  }

  const body = await req.json().catch(() => null);
  const next = body?.status;
  if (next !== "APPROVED" && next !== "DECLINED") {
    return NextResponse.json({ error: "Status must be APPROVED or DECLINED." }, { status: 400 });
  }

  const result = await prisma.$transaction(async (tx) => {
    const rows = await tx.$queryRaw<
      Array<{ id: string; status: string; slotId: string; customerId: string }>
    >`
      SELECT id, status::text AS status, "slotId", "customerId"
      FROM "Reservation"
      WHERE id::text = ${id}
      FOR UPDATE
    `;
    const reservation = rows[0];
    if (!reservation) return { error: "missing" as const };
    if (reservation.status !== "PENDING") return { error: "closed" as const };

    if (next === "DECLINED") {
      await tx.reservation.update({ where: { id }, data: { status: "DECLINED" } });
      await writeAudit(tx, {
        action: "DECLINE",
        entity: "Reservation",
        entityId: id,
        customerId: reservation.customerId,
        userId: session.userId,
      });
      return { status: "DECLINED" as const };
    }

    const slots = await tx.$queryRaw<Array<{ id: string; booked: number; capacity: number }>>`
      SELECT id, booked, capacity FROM "Slot" WHERE id::text = ${reservation.slotId} FOR UPDATE
    `;
    const slot = slots[0];
    if (!slot || !canBookSlot(slot.booked, slot.capacity)) {
      await tx.reservation.update({ where: { id }, data: { status: "DECLINED" } });
      await writeAudit(tx, {
        action: "DECLINE",
        entity: "Reservation",
        entityId: id,
        customerId: reservation.customerId,
        userId: session.userId,
        meta: JSON.stringify({ reason: "Slot is full" }),
      });
      return { status: "DECLINED" as const, reason: "Slot is full" };
    }

    await tx.reservation.update({ where: { id }, data: { status: "APPROVED" } });
    await tx.slot.update({
      where: { id: reservation.slotId },
      data: { booked: { increment: 1 } },
    });
    await writeAudit(tx, {
      action: "APPROVE",
      entity: "Reservation",
      entityId: id,
      customerId: reservation.customerId,
      userId: session.userId,
    });
    return { status: "APPROVED" as const };
  });

  if ("error" in result && result.error === "missing") {
    return NextResponse.json({ error: "Reservation not found" }, { status: 404 });
  }
  if ("error" in result && result.error === "closed") {
    return NextResponse.json({ error: "This reservation was already reviewed." }, { status: 409 });
  }
  return NextResponse.json(result);
}
