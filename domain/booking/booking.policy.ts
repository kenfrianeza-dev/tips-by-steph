import { canHoldSlot, isUuid } from "@/lib/booking-rules";

export const BookingPolicy = {
  publicSlot: (slotId: string) => isUuid(slotId),
  publicStatus: (ref: string) => isUuid(ref),
  slotOpen: (booked: number, pending: number, capacity: number) =>
    canHoldSlot(booked, pending, capacity),
};
