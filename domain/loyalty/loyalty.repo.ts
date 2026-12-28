import { prisma } from "@/lib/prisma";
import { writeAudit } from "@/lib/audit";
import { isWithinMs, STAMP_COOLDOWN_MS, STAMP_UNDO_MS } from "@/lib/booking-rules";

export const LoyaltyRepo = {
  async findPublicPoints(customerId: string) {
    return prisma.customer.findUnique({
      where: { id: customerId },
      select: { loyaltyPoints: true },
    });
  },

  async listCustomers() {
    return prisma.customer.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        phone: true,
        email: true,
        loyaltyPoints: true,
      },
    });
  },

  async findStaffCustomer(customerId: string) {
    return prisma.customer.findUnique({
      where: { id: customerId },
      select: {
        name: true,
        phone: true,
        email: true,
        loyaltyPoints: true,
        stamps: { orderBy: { createdAt: "desc" }, take: 1, select: { createdAt: true } },
      },
    });
  },

  async stamp(customerId: string) {
    return prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<Array<{ id: string; loyaltyPoints: number }>>`
        SELECT id, "loyaltyPoints" FROM "Customer" WHERE id::text = ${customerId} FOR UPDATE
      `;
      const customer = rows[0];
      if (!customer) return { error: "missing" as const };

      const last = await tx.stamp.findFirst({
        where: { customerId },
        orderBy: { createdAt: "desc" },
      });
      if (isWithinMs(last?.createdAt ?? null, Date.now(), STAMP_COOLDOWN_MS)) {
        return { error: "cooldown" as const };
      }

      const stamp = await tx.stamp.create({ data: { customerId } });
      const updated = await tx.customer.update({
        where: { id: customerId },
        data: { loyaltyPoints: { increment: 1 } },
      });
      return { stampId: stamp.id, points: updated.loyaltyPoints };
    });
  },

  async undoStamp(customerId: string) {
    return prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<Array<{ id: string; loyaltyPoints: number }>>`
        SELECT id, "loyaltyPoints" FROM "Customer" WHERE id::text = ${customerId} FOR UPDATE
      `;
      const customer = rows[0];
      if (!customer) return { error: "missing" as const };

      const last = await tx.stamp.findFirst({
        where: { customerId },
        orderBy: { createdAt: "desc" },
      });
      if (!last || !isWithinMs(last.createdAt, Date.now(), STAMP_UNDO_MS)) {
        return { error: "expired" as const };
      }

      await tx.stamp.delete({ where: { id: last.id } });
      const updated = await tx.customer.update({
        where: { id: customerId },
        data: { loyaltyPoints: Math.max(0, customer.loyaltyPoints - 1) },
      });
      return { points: updated.loyaltyPoints };
    });
  },

  async redeem(customerId: string, userId: string, loyaltyGoal: number) {
    return prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<Array<{ id: string; loyaltyPoints: number }>>`
        SELECT id, "loyaltyPoints" FROM "Customer" WHERE id::text = ${customerId} FOR UPDATE
      `;
      const customer = rows[0];
      if (!customer) return { error: "missing" as const };
      if (customer.loyaltyPoints < loyaltyGoal) return { error: "short" as const };

      await tx.customer.update({
        where: { id: customerId },
        data: { loyaltyPoints: 0 },
      });
      await writeAudit(tx, {
        action: "REDEEM",
        entity: "Customer",
        entityId: customerId,
        customerId,
        userId,
        meta: JSON.stringify({ previousPoints: customer.loyaltyPoints }),
      });
      return { points: 0 };
    });
  },
};
