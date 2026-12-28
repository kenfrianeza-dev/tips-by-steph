import { describe, expect, it } from "vitest";
import { idsForDeleteAll, slotHasBooking } from "./slot-delete";

const slots = [
  { id: "open", booked: 0, pending: 0 },
  { id: "pending", booked: 0, pending: 1 },
  { id: "booked", booked: 1, pending: 0 },
];

describe("slot delete selection", () => {
  it("treats approved and pending holds as bookings", () => {
    expect(slotHasBooking({ booked: 0, pending: 0 })).toBe(false);
    expect(slotHasBooking({ booked: 0, pending: 1 })).toBe(true);
    expect(slotHasBooking({ booked: 1, pending: 0 })).toBe(true);
  });

  it("keeps booked times unless they are checked", () => {
    expect(idsForDeleteAll(slots, [])).toEqual(["open"]);
    expect(idsForDeleteAll(slots, ["pending"])).toEqual(["open", "pending"]);
    expect(idsForDeleteAll(slots, ["pending", "booked"])).toEqual([
      "open",
      "pending",
      "booked",
    ]);
  });
});
