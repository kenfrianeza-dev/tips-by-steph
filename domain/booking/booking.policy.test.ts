import { describe, expect, it } from "vitest";
import { BookingPolicy } from "./booking.policy";

describe("BookingPolicy", () => {
  it("gates public slot and status pages by UUID", () => {
    expect(BookingPolicy.publicSlot("aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee")).toBe(true);
    expect(BookingPolicy.publicStatus("not-a-uuid")).toBe(false);
  });

  it("treats pending holds as occupying a slot", () => {
    expect(BookingPolicy.slotOpen(0, 0, 1)).toBe(true);
    expect(BookingPolicy.slotOpen(0, 1, 1)).toBe(false);
  });
});
