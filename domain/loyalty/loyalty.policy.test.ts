import { describe, expect, it } from "vitest";
import { LoyaltyPolicy } from "./loyalty.policy";

describe("LoyaltyPolicy", () => {
  it("lets manage:shop cover staff loyalty and scan actions", () => {
    const permissions = ["manage:shop"];
    expect(LoyaltyPolicy.viewLoyalty(permissions)).toBe(true);
    expect(LoyaltyPolicy.viewScan(permissions)).toBe(true);
    expect(LoyaltyPolicy.lookupCustomer(permissions)).toBe(true);
    expect(LoyaltyPolicy.updateScan(permissions)).toBe(true);
  });

  it("separates list read from scan updates", () => {
    expect(LoyaltyPolicy.viewLoyalty(["read:shop.loyalty"])).toBe(true);
    expect(LoyaltyPolicy.updateScan(["read:shop.loyalty"])).toBe(false);
    expect(LoyaltyPolicy.updateScan(["update:shop.scan"])).toBe(true);
    expect(LoyaltyPolicy.viewScan(["read:shop.loyalty"])).toBe(false);
  });

  it("accepts a UUID as a public loyalty card gate", () => {
    expect(LoyaltyPolicy.publicCard("aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee")).toBe(true);
    expect(LoyaltyPolicy.publicCard("not-a-uuid")).toBe(false);
  });
});
