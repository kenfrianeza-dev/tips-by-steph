import { PrismaClient } from "@prisma/client";

export async function seedPermissions(prisma: PrismaClient) {
  console.log("🔑 Seeding Permissions...");

  const permissions = [
    { module: "System", action: "*", resource: "*", description: "Full system access" },
    { module: "Dashboard", action: "read", resource: "dashboard", description: "Access dashboard" },
    
    // User Management
    { module: "User Management", action: "read", resource: "user-management", description: "Access user management" },
    { module: "User Management", action: "manage", resource: "user-management", description: "Full user management access" },
    
    { module: "User Management", action: "read", resource: "user-management.users", description: "View users" },
    { module: "User Management", action: "create", resource: "user-management.users", description: "Create users" },
    { module: "User Management", action: "update", resource: "user-management.users", description: "Update users" },
    { module: "User Management", action: "delete", resource: "user-management.users", description: "Delete users" },
    { module: "User Management", action: "manage", resource: "user-management.users", description: "Full user management" },
    
    { module: "User Management", action: "read", resource: "user-management.roles-and-permissions", description: "View roles and permissions" },
    { module: "User Management", action: "create", resource: "user-management.roles-and-permissions", description: "Create roles" },
    { module: "User Management", action: "update", resource: "user-management.roles-and-permissions", description: "Update roles" },
    { module: "User Management", action: "delete", resource: "user-management.roles-and-permissions", description: "Delete roles" },
    { module: "User Management", action: "manage", resource: "user-management.roles-and-permissions", description: "Full roles and permissions management" },
    
    // System Settings
    { module: "System Settings", action: "read", resource: "system-settings", description: "View system settings" },
    { module: "System Settings", action: "update", resource: "system-settings", description: "Update system settings" },
    { module: "System Settings", action: "manage", resource: "system-settings", description: "Full system settings access" },
    
    // System Settings - Categories
    { module: "System Settings", action: "read", resource: "system-settings.organization", description: "View organization settings" },
    { module: "System Settings", action: "update", resource: "system-settings.organization", description: "Update organization settings" },
    
    { module: "System Settings", action: "read", resource: "system-settings.localization", description: "View localization settings" },
    { module: "System Settings", action: "update", resource: "system-settings.localization", description: "Update localization settings" },
    
    { module: "System Settings", action: "read", resource: "system-settings.user-auth-settings", description: "View user & auth settings" },
    { module: "System Settings", action: "update", resource: "system-settings.user-auth-settings", description: "Update user & auth settings" },
    
    { module: "System Settings", action: "read", resource: "system-settings.ui-branding", description: "View UI branding settings" },
    { module: "System Settings", action: "update", resource: "system-settings.ui-branding", description: "Update UI branding settings" },
    
    { module: "System Settings", action: "read", resource: "system-settings.system-behavior", description: "View system behavior settings" },
    { module: "System Settings", action: "update", resource: "system-settings.system-behavior", description: "Update system behavior settings" },
    
    { module: "System Settings", action: "read", resource: "system-settings.module-toggles", description: "View module toggle settings" },
    { module: "System Settings", action: "update", resource: "system-settings.module-toggles", description: "Update module toggle settings" },
    
    { module: "System Settings", action: "read", resource: "system-settings.financial-billing", description: "View financial & billing settings" },
    { module: "System Settings", action: "update", resource: "system-settings.financial-billing", description: "Update financial & billing settings" },
    
    { module: "System Settings", action: "read", resource: "system-settings.developer-integration", description: "View developer integration settings" },
    { module: "System Settings", action: "update", resource: "system-settings.developer-integration", description: "Update developer integration settings" },

    // Shop
    { module: "Shop", action: "read", resource: "shop", description: "Access shop desk" },
    { module: "Shop", action: "manage", resource: "shop", description: "Full shop desk access" },

    { module: "Shop", action: "read", resource: "shop.reservations", description: "View reservations" },
    { module: "Shop", action: "update", resource: "shop.reservations", description: "Approve or decline reservations" },
    { module: "Shop", action: "manage", resource: "shop.reservations", description: "Full reservations access" },

    { module: "Shop", action: "read", resource: "shop.calendar", description: "View calendar" },
    { module: "Shop", action: "create", resource: "shop.calendar", description: "Publish appointment times" },
    { module: "Shop", action: "update", resource: "shop.calendar", description: "Update appointment times" },
    { module: "Shop", action: "delete", resource: "shop.calendar", description: "Delete appointment times" },
    { module: "Shop", action: "manage", resource: "shop.calendar", description: "Full calendar access" },

    { module: "Shop", action: "read", resource: "shop.scan", description: "Use loyalty card scanner" },
    { module: "Shop", action: "update", resource: "shop.scan", description: "Stamp, undo, or redeem loyalty cards" },
    { module: "Shop", action: "manage", resource: "shop.scan", description: "Full loyalty scanner access" },

    { module: "Shop", action: "read", resource: "shop.loyalty", description: "View client loyalty cards" },
    { module: "Shop", action: "manage", resource: "shop.loyalty", description: "Full loyalty list access" },
  ];

  for (const p of permissions) {
    await prisma.permission.upsert({
      where: {
        action_resource: { action: p.action, resource: p.resource },
      },
      update: {
        description: p.description,
        module: p.module,
      },
      create: p,
    });
  }

  console.log("✅ Permissions seeded.");
}
