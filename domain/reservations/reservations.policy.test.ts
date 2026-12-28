import { describe, expect, it } from "vitest";
import { ReservationsPolicy } from "./reservations.policy";

describe("ReservationsPolicy", () => {
  it("lets manage:shop view and review reservations", () => {
    expect(ReservationsPolicy.view(["manage:shop"])).toBe(true);
    expect(ReservationsPolicy.update(["manage:shop"])).toBe(true);
  });

  it("lets read view but not review", () => {
    expect(ReservationsPolicy.view(["read:shop.reservations"])).toBe(true);
    expect(ReservationsPolicy.update(["read:shop.reservations"])).toBe(false);
    expect(ReservationsPolicy.update(["update:shop.reservations"])).toBe(true);
  });
});
