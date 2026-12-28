import { describe, expect, it } from "vitest";
import {
  EMAIL_PATTERN,
  attemptWindowStart,
  canBookSlot,
  canHoldSlot,
  customerIdFromQr,
  isJpeg,
  isOverBookingLimit,
  isOverLoginLimit,
  isPng,
  isProofTooLarge,
  isValidEmail,
  isValidName,
  isValidPhone,
  isWithinMs,
  formatDateTime,
  formatSlotTime,
  proofKind,
} from "./booking-rules";

describe("booking rules", () => {
  it("caps bookings at 3 and logins at 5", () => {
    expect(isOverBookingLimit(2)).toBe(false);
    expect(isOverBookingLimit(3)).toBe(true);
    expect(isOverLoginLimit(4)).toBe(false);
    expect(isOverLoginLimit(5)).toBe(true);
  });

  it("honors live booking and login limits", () => {
    expect(isOverBookingLimit(3, 5)).toBe(false);
    expect(isOverBookingLimit(5, 5)).toBe(true);
    expect(isOverLoginLimit(6, 7)).toBe(false);
    expect(isOverLoginLimit(7, 7)).toBe(true);
  });

  it("keeps attempts from the last hour", () => {
    const now = Date.parse("2026-12-16T08:00:00.000Z");
    const start = attemptWindowStart(now);
    expect(start.toISOString()).toBe("2026-12-16T07:00:00.000Z");
  });

  it("checks phone, name, and email", () => {
    expect(isValidPhone("09171234567")).toBe(true);
    expect(isValidPhone("9171234567")).toBe(false);
    expect(isValidPhone("091712345678")).toBe(false);
    expect(isValidName("Ana")).toBe(true);
    expect(isValidName("")).toBe(false);
    expect(isValidName("a".repeat(101))).toBe(false);
    expect(isValidEmail("a@b.co")).toBe(true);
    expect(EMAIL_PATTERN.test("not-an-email")).toBe(false);
    expect(isValidEmail(`${"a".repeat(250)}@b.co`)).toBe(false);
  });

  it("accepts only png and jpeg magic bytes under 4MB", () => {
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d]);
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
    const gif = new Uint8Array([0x47, 0x49, 0x46, 0x38]);
    expect(isPng(png)).toBe(true);
    expect(isJpeg(jpeg)).toBe(true);
    expect(proofKind(gif)).toBeNull();
    expect(isProofTooLarge(4 * 1024 * 1024)).toBe(false);
    expect(isProofTooLarge(4 * 1024 * 1024 + 1)).toBe(true);
  });

  it("reads a customer id only from a loyalty URL", () => {
    const id = "11111111-1111-4111-8111-111111111111";
    expect(customerIdFromQr(`https://tips.example/loyalty/${id}`)).toBe(id);
    expect(customerIdFromQr(`https://tips.example/status/${id}`)).toBeNull();
    expect(customerIdFromQr("not a url")).toBeNull();
  });

  it("treats a full slot as closed and a recent stamp as cooling down", () => {
    expect(canBookSlot(1, 1)).toBe(false);
    expect(canBookSlot(0, 1)).toBe(true);
    expect(canHoldSlot(0, 1, 1)).toBe(false);
    expect(canHoldSlot(1, 0, 1)).toBe(false);
    const now = 1_000_000;
    expect(isWithinMs(new Date(now - 29_000), now, 30_000)).toBe(true);
    expect(isWithinMs(new Date(now - 30_000), now, 30_000)).toBe(false);
    expect(isWithinMs(null, now, 30_000)).toBe(false);
  });

  it("shows booking timestamps in Manila time", () => {
    expect(formatDateTime("2026-12-20T20:29:36.052Z")).toBe("Dec 21, 2026, 4:29 AM");
  });

  it("formats timestamps in the configured timezone", () => {
    expect(formatDateTime("2026-12-20T20:29:36.052Z", "UTC")).toBe("Dec 20, 2026, 8:29 PM");
  });

  it("shows slot times with AM and PM", () => {
    expect(formatSlotTime("00:00")).toBe("12:00 AM");
    expect(formatSlotTime("10:00")).toBe("10:00 AM");
    expect(formatSlotTime("12:00")).toBe("12:00 PM");
    expect(formatSlotTime("14:00")).toBe("2:00 PM");
    expect(formatSlotTime("18:00")).toBe("6:00 PM");
  });
});
