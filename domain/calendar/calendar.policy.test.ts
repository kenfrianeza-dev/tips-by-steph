import { describe, expect, it } from "vitest";
import { CalendarPolicy } from "./calendar.policy";

describe("CalendarPolicy", () => {
  it("lets manage:shop view, publish, and delete times", () => {
    expect(CalendarPolicy.view(["manage:shop"])).toBe(true);
    expect(CalendarPolicy.create(["manage:shop"])).toBe(true);
    expect(CalendarPolicy.delete(["manage:shop"])).toBe(true);
  });

  it("lets read view without mutating", () => {
    expect(CalendarPolicy.view(["read:shop.calendar"])).toBe(true);
    expect(CalendarPolicy.create(["read:shop.calendar"])).toBe(false);
    expect(CalendarPolicy.delete(["read:shop.calendar"])).toBe(false);
    expect(CalendarPolicy.create(["create:shop.calendar"])).toBe(true);
    expect(CalendarPolicy.delete(["delete:shop.calendar"])).toBe(true);
  });
});
