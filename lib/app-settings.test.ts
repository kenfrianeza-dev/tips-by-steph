import { describe, expect, it } from "vitest";
import { DEFAULT_APP_SETTINGS, parseAppSettings } from "./app-settings";

describe("parseAppSettings", () => {
  it("falls back to shop defaults when rows are missing", () => {
    expect(parseAppSettings({})).toEqual(DEFAULT_APP_SETTINGS);
  });

  it("parses live booking, loyalty, and maintenance values", () => {
    const settings = parseAppSettings({
      app_name: "Steph Studio",
      services: "Manicure, Nail art",
      booking_limit: "5",
      proof_max_mb: "2",
      loyalty_goal: "8",
      max_login_attempts: "7",
      maintenance_mode: "true",
      timezone: "Asia/Manila",
    });

    expect(settings.appName).toBe("Steph Studio");
    expect(settings.services).toEqual(["Manicure", "Nail art"]);
    expect(settings.bookingLimit).toBe(5);
    expect(settings.proofMaxBytes).toBe(2 * 1024 * 1024);
    expect(settings.loyaltyGoal).toBe(8);
    expect(settings.maxLoginAttempts).toBe(7);
    expect(settings.maintenanceMode).toBe(true);
  });
});
