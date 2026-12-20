import { NavCategory } from "@/app/config/navigation/navigation-constants";
import { calendarNav, loyaltyNav, reservationsNav, scanNav } from "@/app/config/navigation/items/shop.nav";

export const SIDEBAR_CONFIG: Record<string, NavCategory> = {
  shop: {
    label: "Shop",
    items: [reservationsNav, calendarNav, scanNav, loyaltyNav],
  },
};
