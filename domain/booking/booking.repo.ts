import { prisma } from "@/lib/prisma";
import { attemptWindowStart, canHoldSlot } from "@/lib/booking-rules";

export const BookingRepo = {
  async listUpcomingSlots(start: Date) {
    return prisma.slot.findMany({
      where: { date: { gte: start } },
      include: {
        reservations: {
          where: { status: "PENDING" },
          select: { id: true },
        },
      },
      orderBy: [{ date: "asc" }, { time: "asc" }],
    });
  },

  async findSlotWithPending(slotId: string) {
    return prisma.slot.findUnique({
      where: { id: slotId },
      include: {
        reservations: {
          where: { status: "PENDING" },
          select: { id: true },
        },
      },
    });
  },

  async findSlot(slotId: string) {
    return prisma.slot.findUnique({ where: { id: slotId } });
  },

  async findPublicStatus(ref: string) {
    return prisma.reservation.findUnique({
      where: { id: ref },
      select: {
        status: true,
        service: true,
        customer: { select: { name: true } },
        slot: { select: { date: true, time: true } },
      },
    });
  },

  async countRecentAttempts(ip: string) {
    return prisma.bookingAttempt.count({
      where: { ip, createdAt: { gt: attemptWindowStart() } },
    });
  },

  async recordAttempt(ip: string) {
    await prisma.bookingAttempt.create({ data: { ip } });
  },

  async createGuestBooking(input: {
    slotId: string;
    name: string;
    phone: string;
    email: string;
    service: string;
    proofUrl: string;
  }) {
    return prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<Array<{ id: string; booked: number; capacity: number }>>`
        SELECT id, booked, capacity FROM "Slot" WHERE id::text = ${input.slotId} FOR UPDATE
      `;
      const locked = rows[0];
      if (!locked) return { error: "missing" as const };

      const pending = await tx.reservation.count({
        where: { slotId: input.slotId, status: "PENDING" },
      });
      if (!canHoldSlot(locked.booked, pending, locked.capacity)) {
        return { error: "full" as const };
      }

      const customer = await tx.customer.upsert({
        where: { phone: input.phone },
        create: {
          phone: input.phone,
          email: input.email,
          name: input.name,
          loyaltyPoints: 1,
          stamps: { create: {} },
        },
        update: { email: input.email, name: input.name },
      });
      const reservation = await tx.reservation.create({
        data: {
          customerId: customer.id,
          slotId: input.slotId,
          service: input.service,
          proofUrl: input.proofUrl,
        },
      });
      return { reservationId: reservation.id, customerId: customer.id };
    });
  },
};
