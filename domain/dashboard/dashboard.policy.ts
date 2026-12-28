import { PermissionEngine as P } from "@/domain/shared/permission.engine";

export const DashboardPolicy = {
  view: (permissions: string[]) => P.has(permissions, "read:dashboard"),
};
