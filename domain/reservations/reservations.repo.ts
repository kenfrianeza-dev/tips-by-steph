import { prisma } from "@/lib/prisma";
import { writeAudit } from "@/lib/audit";
import { canBookSlot } from "@/lib/booking-rules";

export const ReservationsRepo = {
  async list() {
    return prisma.reservation.findMany({
      include: { customer: true, slot: true },
      orderBy: { createdAt: "desc" },
    });
  },

  async updateStatus(id: string, next: "APPROVED" | "DECLINED", userId: string) {
    return prisma.$transaction(async (tx) => {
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
          userId,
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
          userId,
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
        userId,
      });
      return { status: "APPROVED" as const };
    });
  },
};
