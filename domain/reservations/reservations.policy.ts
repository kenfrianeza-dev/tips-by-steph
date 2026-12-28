import { PermissionEngine as P } from "@/domain/shared/permission.engine";

export const ReservationsPolicy = {
  view: (permissions: string[]) =>
    P.hasAny(permissions, ["manage:shop.reservations", "read:shop.reservations", "manage:shop"]),
  update: (permissions: string[]) =>
    P.hasAny(permissions, ["manage:shop.reservations", "update:shop.reservations", "manage:shop"]),
};
