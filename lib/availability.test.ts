import { describe, expect, it } from "vitest";
import {
  buildRangeDates,
  dayAvailability,
  eachDateKey,
  slotState,
} from "./availability";
import { canHoldSlot, isSlotTime, slotHeldCount } from "./booking-rules";

describe("availability", () => {
  it("holds a slot while payment is pending", () => {
    expect(slotHeldCount(0, 1)).toBe(1);
    expect(canHoldSlot(0, 1, 1)).toBe(false);
    expect(canHoldSlot(0, 0, 1)).toBe(true);
    expect(slotState({ booked: 0, pending: 1, capacity: 1 })).toBe("pending");
    expect(slotState({ booked: 1, pending: 0, capacity: 1 })).toBe("booked");
    expect(slotState({ booked: 0, pending: 0, capacity: 1 })).toBe("available");
  });

  it("marks a day available when any slot is still open", () => {
    expect(
      dayAvailability([
        { booked: 1, pending: 0, capacity: 1 },
        { booked: 0, pending: 0, capacity: 1 },
      ]),
    ).toBe("available");
    expect(dayAvailability([{ booked: 0, pending: 1, capacity: 1 }])).toBe("pending");
    expect(dayAvailability([{ booked: 1, pending: 0, capacity: 1 }])).toBe("booked");
    expect(dayAvailability([])).toBe("closed");
  });

  it("builds an inclusive date range and honors weekday and date exclusions", () => {
    expect(eachDateKey("2026-12-01", "2026-12-03")).toEqual([
      "2026-12-01",
      "2026-12-02",
      "2026-12-03",
    ]);
    expect(
      buildRangeDates({
        startKey: "2026-12-01",
        endKey: "2026-12-07",
        weekdays: ["1", "2", "3", "4", "5"],
        excludedDates: ["2026-12-03"],
      }),
    ).toEqual(["2026-12-01", "2026-12-02", "2026-12-04", "2026-12-07"]);
    expect(isSlotTime("09:30")).toBe(true);
    expect(isSlotTime("9:30")).toBe(false);
  });
});
