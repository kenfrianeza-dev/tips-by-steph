import { Status } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const ACTIVE_BOOKING: Status[] = [Status.PENDING, Status.APPROVED];

export const CalendarRepo = {
  async listSlots() {
    return prisma.slot.findMany({
      include: {
        reservations: {
          where: { status: "PENDING" },
          select: { id: true },
        },
      },
      orderBy: [{ date: "asc" }, { time: "asc" }],
    });
  },

  async findByDateTime(date: Date, time: string) {
    return prisma.slot.findFirst({
      where: { date, time },
      select: { id: true },
    });
  },

  async createSlot(data: { date: Date; time: string; capacity: number }, userId: string) {
    await prisma.slot.create({ data });
    await prisma.auditLog.create({
      data: {
        action: "CREATE_SLOT",
        entity: "Slot",
        userId,
        meta: JSON.stringify({ time: data.time, capacity: data.capacity }),
      },
    });
  },

  async findSlotsInRange(start: Date, end: Date) {
    return prisma.slot.findMany({
      where: { date: { gte: start, lte: end } },
      select: { date: true, time: true },
    });
  },

  async createManySlots(
    data: Array<{ date: Date; time: string; capacity: number }>,
    userId: string,
    meta: Record<string, unknown>,
  ) {
    if (data.length > 0) {
      await prisma.slot.createMany({ data });
    }
    await prisma.auditLog.create({
      data: {
        action: "CREATE_SLOT_RANGE",
        entity: "Slot",
        userId,
        meta: JSON.stringify(meta),
      },
    });
  },

  async findSlotForDelete(id: string) {
    return prisma.slot.findUnique({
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
  },

  async listSlotsForDeleteAll() {
    return prisma.slot.findMany({
      select: {
        id: true,
        booked: true,
        reservations: {
          where: { status: { in: ACTIVE_BOOKING } },
          select: { id: true },
        },
      },
    });
  },

  async deleteSlotsById(ids: string[], userId: string, action: string) {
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
  },
};
