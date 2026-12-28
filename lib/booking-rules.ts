export const SERVICES = ["Manicure", "Gel polish", "Nail extensions"] as const;

export const PROOF_MAX_BYTES = 4 * 1024 * 1024;
export const BOOKING_LIMIT = 3;
export const LOGIN_LIMIT = 5;
export const ATTEMPT_WINDOW_MS = 60 * 60 * 1000;
export const STAMP_COOLDOWN_MS = 30_000;
export const STAMP_UNDO_MS = 10_000;
export const NAME_MAX = 100;
export const EMAIL_MAX = 254;
export const LOYALTY_GOAL = 10;
export const PROOF_URL_TTL_SECONDS = 60;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_PATTERN = /^09\d{9}$/;
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isOverBookingLimit(count: number, limit = BOOKING_LIMIT) {
  return count >= limit;
}

export function isOverLoginLimit(count: number, limit = LOGIN_LIMIT) {
  return count >= limit;
}

export function attemptWindowStart(now = Date.now()) {
  return new Date(now - ATTEMPT_WINDOW_MS);
}

export function isValidEmail(value: string) {
  const email = value.trim();
  return email.length > 0 && email.length <= EMAIL_MAX && EMAIL_PATTERN.test(email);
}

export function isValidPhone(value: string) {
  return PHONE_PATTERN.test(value.trim());
}

export function isValidName(value: string) {
  const name = value.trim();
  return name.length > 0 && name.length <= NAME_MAX;
}

export function isAllowedService(value: string, services: readonly string[] = SERVICES) {
  return services.includes(value);
}

export function isProofTooLarge(bytes: number, maxBytes = PROOF_MAX_BYTES) {
  return bytes > maxBytes;
}

export function proofMaxBytesFromMb(megabytes: number) {
  return megabytes * 1024 * 1024;
}

export function parseServicesList(value: string | null | undefined) {
  if (!value) return [...SERVICES];
  const items = value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return items.length > 0 ? items : [...SERVICES];
}

export function isPng(bytes: Uint8Array) {
  return (
    bytes.length >= 4 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  );
}

export function isJpeg(bytes: Uint8Array) {
  return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
}

export function proofKind(bytes: Uint8Array): "png" | "jpeg" | null {
  if (isPng(bytes)) return "png";
  if (isJpeg(bytes)) return "jpeg";
  return null;
}

export function isUuid(value: string) {
  return UUID_PATTERN.test(value);
}

export function canBookSlot(booked: number, capacity: number) {
  return booked < capacity;
}

export function slotHeldCount(booked: number, pending: number) {
  return booked + pending;
}

export function canHoldSlot(booked: number, pending: number, capacity: number) {
  return canBookSlot(slotHeldCount(booked, pending), capacity);
}

export function isSlotTime(value: string) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function isWithinMs(at: Date | null, now: number, windowMs: number) {
  if (!at) return false;
  return now - at.getTime() < windowMs;
}

export function customerIdFromQr(value: string): string | null {
  try {
    const url = new URL(value);
    const parts = url.pathname.split("/").filter(Boolean);
    const index = parts.indexOf("loyalty");
    const id = index >= 0 ? parts[index + 1] : undefined;
    if (!id || !isUuid(id)) return null;
    return id;
  } catch {
    return null;
  }
}

export function clientIpFrom(get: (name: string) => string | null | undefined) {
  const forwarded = get("x-forwarded-for");
  if (forwarded) {
    const ip = forwarded.split(",")[0]?.trim();
    if (ip) return ip;
  }
  return get("x-real-ip")?.trim() || "unknown";
}

export function parseSlotDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return null;
  return date;
}

export function formatSlotDate(date: Date) {
  return new Intl.DateTimeFormat("en-PH", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatSlotTime(time: string) {
  if (!isSlotTime(time)) return time;
  const [hours, minutes] = time.split(":").map(Number);
  return new Intl.DateTimeFormat("en-PH", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  }).format(new Date(Date.UTC(1970, 0, 1, hours, minutes)));
}

export function formatDateTime(value: Date | string, timeZone = "Asia/Manila") {
  return new Intl.DateTimeFormat("en-PH", {
    dateStyle: "medium",
    timeStyle: "short",
    hour12: true,
    timeZone,
  }).format(new Date(value));
}

export function slotDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}
