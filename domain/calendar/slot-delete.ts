export type SlotHold = {
  id: string;
  booked: number;
  pending: number;
};

export function slotHasBooking(slot: Pick<SlotHold, "booked" | "pending">) {
  return slot.booked > 0 || slot.pending > 0;
}

export function idsForDeleteAll(
  slots: SlotHold[],
  confirmedBookedIds: Iterable<string>,
) {
  const confirmed = new Set(confirmedBookedIds);
  return slots
    .filter((slot) => !slotHasBooking(slot) || confirmed.has(slot.id))
    .map((slot) => slot.id);
}
