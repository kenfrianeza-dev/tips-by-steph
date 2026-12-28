import { PermissionEngine as P } from "@/domain/shared/permission.engine";
import { isUuid } from "@/lib/booking-rules";

export const LoyaltyPolicy = {
  viewLoyalty: (permissions: string[]) =>
    P.hasAny(permissions, ["manage:shop.loyalty", "read:shop.loyalty", "manage:shop"]),
  viewScan: (permissions: string[]) =>
    P.hasAny(permissions, ["manage:shop.scan", "read:shop.scan", "manage:shop"]),
  lookupCustomer: (permissions: string[]) =>
    LoyaltyPolicy.viewScan(permissions) || LoyaltyPolicy.viewLoyalty(permissions),
  updateScan: (permissions: string[]) =>
    P.hasAny(permissions, ["manage:shop.scan", "update:shop.scan", "manage:shop"]),

  publicCard: (customerId: string) => isUuid(customerId),
};
