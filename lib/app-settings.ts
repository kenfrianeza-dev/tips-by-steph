import { cache } from "react";
import { SystemSettingsRepo } from "@/domain/system/system-settings.repo";
import {
  BOOKING_LIMIT,
  LOGIN_LIMIT,
  LOYALTY_GOAL,
  PROOF_MAX_BYTES,
  SERVICES,
  parseServicesList,
  proofMaxBytesFromMb,
} from "@/lib/booking-rules";

export type AppSettings = {
  orgName: string;
  address: string;
  contactEmail: string;
  contactPhone: string;
  timezone: string;
  currency: string;
  currencySymbol: string;
  appName: string;
  appNameShort: string;
  logo: string;
  favicon: string;
  footerText: string;
  services: string[];
  bookingLimit: number;
  proofMaxMb: number;
  proofMaxBytes: number;
  paymentInstructions: string;
  paymentAccountName: string;
  paymentAccountNumber: string;
  loyaltyGoal: number;
  passwordMinLength: number;
  maxLoginAttempts: number;
  maintenanceMode: boolean;
  maintenanceMessage: string;
};

export const DEFAULT_APP_SETTINGS: AppSettings = {
  orgName: "Tips by Steph",
  address: "",
  contactEmail: "",
  contactPhone: "",
  timezone: "Asia/Manila",
  currency: "PHP",
  currencySymbol: "₱",
  appName: "Tips by Steph",
  appNameShort: "TBS",
  logo: "/tips-by-steph-logo.png",
  favicon: "/tips-by-steph-logo.ico",
  footerText: "© 2026 Tips by Steph",
  services: [...SERVICES],
  bookingLimit: BOOKING_LIMIT,
  proofMaxMb: PROOF_MAX_BYTES / (1024 * 1024),
  proofMaxBytes: PROOF_MAX_BYTES,
  paymentInstructions: "Send the down payment, then upload a screenshot of the receipt.",
  paymentAccountName: "",
  paymentAccountNumber: "",
  loyaltyGoal: LOYALTY_GOAL,
  passwordMinLength: 8,
  maxLoginAttempts: LOGIN_LIMIT,
  maintenanceMode: false,
  maintenanceMessage: "Online booking is paused for a short while. Please check back soon.",
};

function readString(map: Record<string, string | null>, key: string, fallback: string) {
  const value = map[key];
  return value == null || value.trim() === "" ? fallback : value;
}

function readNumber(map: Record<string, string | null>, key: string, fallback: number) {
  const raw = map[key];
  if (raw == null || raw.trim() === "") return fallback;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function readBoolean(map: Record<string, string | null>, key: string, fallback: boolean) {
  const raw = map[key];
  if (raw === "true") return true;
  if (raw === "false") return false;
  return fallback;
}

export function parseAppSettings(map: Record<string, string | null>): AppSettings {
  const proofMaxMb = readNumber(map, "proof_max_mb", DEFAULT_APP_SETTINGS.proofMaxMb);
  return {
    orgName: readString(map, "org_name", DEFAULT_APP_SETTINGS.orgName),
    address: map.address ?? DEFAULT_APP_SETTINGS.address,
    contactEmail: map.contact_email ?? DEFAULT_APP_SETTINGS.contactEmail,
    contactPhone: map.contact_phone ?? DEFAULT_APP_SETTINGS.contactPhone,
    timezone: readString(map, "timezone", DEFAULT_APP_SETTINGS.timezone),
    currency: readString(map, "currency", DEFAULT_APP_SETTINGS.currency),
    currencySymbol: readString(map, "currency_symbol", DEFAULT_APP_SETTINGS.currencySymbol),
    appName: readString(map, "app_name", DEFAULT_APP_SETTINGS.appName),
    appNameShort: readString(map, "app_name_short", DEFAULT_APP_SETTINGS.appNameShort),
    logo: readString(map, "logo", DEFAULT_APP_SETTINGS.logo),
    favicon: readString(map, "favicon", DEFAULT_APP_SETTINGS.favicon),
    footerText: readString(map, "footer_text", DEFAULT_APP_SETTINGS.footerText),
    services: parseServicesList(map.services),
    bookingLimit: readNumber(map, "booking_limit", DEFAULT_APP_SETTINGS.bookingLimit),
    proofMaxMb,
    proofMaxBytes: proofMaxBytesFromMb(proofMaxMb),
    paymentInstructions: readString(
      map,
      "payment_instructions",
      DEFAULT_APP_SETTINGS.paymentInstructions,
    ),
    paymentAccountName: map.payment_account_name ?? DEFAULT_APP_SETTINGS.paymentAccountName,
    paymentAccountNumber: map.payment_account_number ?? DEFAULT_APP_SETTINGS.paymentAccountNumber,
    loyaltyGoal: readNumber(map, "loyalty_goal", DEFAULT_APP_SETTINGS.loyaltyGoal),
    passwordMinLength: readNumber(map, "password_min_length", DEFAULT_APP_SETTINGS.passwordMinLength),
    maxLoginAttempts: readNumber(map, "max_login_attempts", DEFAULT_APP_SETTINGS.maxLoginAttempts),
    maintenanceMode: readBoolean(map, "maintenance_mode", DEFAULT_APP_SETTINGS.maintenanceMode),
    maintenanceMessage: readString(
      map,
      "maintenance_message",
      DEFAULT_APP_SETTINGS.maintenanceMessage,
    ),
  };
}

export const getAppSettings = cache(async (): Promise<AppSettings> => {
  try {
    const map = await SystemSettingsRepo.getAllSettings();
    return parseAppSettings(map);
  } catch {
    return DEFAULT_APP_SETTINGS;
  }
});
