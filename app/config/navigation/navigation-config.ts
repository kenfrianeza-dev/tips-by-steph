import { NavCategory } from "@/app/config/navigation/navigation-constants";
import { dashboardNav } from "@/app/config/navigation/items/dashboard.nav";
import { calendarNav, loyaltyNav, reservationsNav, scanNav } from "@/app/config/navigation/items/shop.nav";
import { systemSettingsNav } from "@/app/config/navigation/items/system-settings.nav";
import { userManagementNav } from "@/app/config/navigation/items/user-management.nav";

export const SIDEBAR_CONFIG: Record<string, NavCategory> = {
  overview: {
    label: "Overview",
    items: [dashboardNav],
  },
  shop: {
    label: "Shop",
    items: [reservationsNav, calendarNav, scanNav, loyaltyNav],
  },
  administration: {
    label: "Administration",
    items: [userManagementNav, systemSettingsNav],
  },
};
