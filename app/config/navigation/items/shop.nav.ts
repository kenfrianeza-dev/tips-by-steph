import { CalendarDays, ClipboardList, ScanLine, Stamp } from "lucide-react";
import { NavItem } from "@/app/config/navigation/navigation-constants";

export const reservationsNav: NavItem = {
  name: "Reservations",
  slug: "admin/reservations",
  icon: ClipboardList,
  permission: ["manage:shop.reservations", "read:shop.reservations"],
  children: [],
};

export const calendarNav: NavItem = {
  name: "Calendar",
  slug: "admin/calendar",
  icon: CalendarDays,
  permission: ["manage:shop.calendar", "read:shop.calendar"],
  children: [],
};

export const scanNav: NavItem = {
  name: "Loyalty Card Scanner",
  slug: "admin/scan",
  icon: ScanLine,
  permission: ["manage:shop.scan", "read:shop.scan"],
  children: [],
};

export const loyaltyNav: NavItem = {
  name: "Client's Loyalty Card",
  slug: "admin/loyalty",
  icon: Stamp,
  permission: ["manage:shop.loyalty", "read:shop.loyalty"],
  children: [],
};
