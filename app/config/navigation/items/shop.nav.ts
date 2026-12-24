import { CalendarDays, ClipboardList, ScanLine, Stamp } from "lucide-react";
import { NavItem } from "@/app/config/navigation/navigation-constants";

export const reservationsNav: NavItem = {
  name: "Reservations",
  slug: "admin/reservations",
  icon: ClipboardList,
  children: [],
};

export const calendarNav: NavItem = {
  name: "Calendar",
  slug: "admin/calendar",
  icon: CalendarDays,
  children: [],
};

export const scanNav: NavItem = {
  name: "Loyalty Card Scanner",
  slug: "admin/scan",
  icon: ScanLine,
  children: [],
};

export const loyaltyNav: NavItem = {
  name: "Client's Loyalty Card",
  slug: "admin/loyalty",
  icon: Stamp,
  children: [],
};
