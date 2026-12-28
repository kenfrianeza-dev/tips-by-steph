import { PermissionEngine as P } from "@/domain/shared/permission.engine";

export const CalendarPolicy = {
  view: (permissions: string[]) =>
    P.hasAny(permissions, ["manage:shop.calendar", "read:shop.calendar", "manage:shop"]),
  create: (permissions: string[]) =>
    P.hasAny(permissions, ["manage:shop.calendar", "create:shop.calendar", "manage:shop"]),
  delete: (permissions: string[]) =>
    P.hasAny(permissions, ["manage:shop.calendar", "delete:shop.calendar", "manage:shop"]),
};
