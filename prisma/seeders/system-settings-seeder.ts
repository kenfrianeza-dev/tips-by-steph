import { PrismaClient } from "@prisma/client";

type SeedSetting = {
  key: string;
  value: string;
  type: string;
  description: string;
  isSensitive?: boolean;
};

type SeedCategory = {
  name: string;
  slug: string;
  description: string;
  icon: string;
  order: number;
  settings: SeedSetting[];
};

const SETTING_CATEGORIES: SeedCategory[] = [
  {
    name: "Organization",
    slug: "organization",
    description: "Shop identity, contact details, and regional defaults",
    icon: "Building2",
    order: 1,
    settings: [
      { key: "org_name", value: "Tips by Steph", type: "string", description: "Shop name" },
      { key: "address", value: "Don Primitivo Ext. Brgy. Holy Spirit, Quezon City", type: "string", description: "Shop address" },
      { key: "contact_email", value: "", type: "string", description: "Primary contact email" },
      { key: "contact_phone", value: "", type: "string", description: "Primary contact phone" },
      { key: "social_media_url", value: "https://www.instagram.com/tips_bysteph/", type: "string", description: "Social media URL" },
      { key: "timezone", value: "Asia/Manila", type: "string", description: "Timezone used for booking timestamps" },
      { key: "currency", value: "PHP", type: "string", description: "Base currency" },
      { key: "currency_symbol", value: "₱", type: "string", description: "Currency symbol" },
    ],
  },
  {
    name: "UI Branding",
    slug: "ui-branding",
    description: "Names, logo, and footer shown across the app",
    icon: "Palette",
    order: 2,
    settings: [
      { key: "app_name", value: "Tips by Steph", type: "string", description: "Application name used in headers" },
      { key: "app_name_short", value: "TBS", type: "string", description: "Short name used in the collapsed sidebar" },
      { key: "logo", value: "/tips-by-steph-logo.png", type: "string", description: "Logo path" },
      { key: "favicon", value: "/tips-by-steph-logo.ico", type: "string", description: "Favicon path" },
    ],
  },
  {
    name: "Booking",
    slug: "booking",
    description: "Services, limits, and cashless payment copy",
    icon: "CalendarHeart",
    order: 3,
    settings: [
      {
        key: "services",
        value: "Manicure, Gel polish, Nail extensions",
        type: "string",
        description: "Comma-separated services offered on the booking form",
      },
      { key: "booking_limit", value: "3", type: "number", description: "Maximum booking attempts per IP per hour" },
      { key: "proof_max_mb", value: "4", type: "number", description: "Maximum payment screenshot size in MB" },
      {
        key: "payment_instructions",
        value: "Send the down payment, then upload a screenshot of the receipt.",
        type: "string",
        description: "Instructions shown on the booking payment step",
      },
      { key: "payment_account_name", value: "", type: "string", description: "Account name for cashless payment" },
      { key: "payment_account_number", value: "", type: "string", description: "Account number for cashless payment" },
    ],
  },
  {
    name: "Loyalty",
    slug: "loyalty",
    description: "Stamp card goal",
    icon: "Stamp",
    order: 4,
    settings: [
      { key: "loyalty_goal", value: "10", type: "number", description: "Stamps needed to redeem a reward" },
    ],
  },
  {
    name: "Staff Auth",
    slug: "user-auth-settings",
    description: "Staff login and password rules",
    icon: "ShieldCheck",
    order: 5,
    settings: [
      { key: "password_min_length", value: "8", type: "number", description: "Minimum password length" },
      { key: "max_login_attempts", value: "5", type: "number", description: "Maximum failed login attempts before lockout" },
    ],
  },
  {
    name: "System Behavior",
    slug: "system-behavior",
    description: "Public booking availability",
    icon: "Cpu",
    order: 6,
    settings: [
      { key: "maintenance_mode", value: "false", type: "boolean", description: "Pause public booking" },
      {
        key: "maintenance_message",
        value: "Online booking is paused for a short while. Please check back soon.",
        type: "string",
        description: "Message shown when public booking is paused",
      },
    ],
  },
];

const BOILERPLATE_VALUES: Record<string, string[]> = {
  org_name: ["ABC Corp"],
  address: ["123 Business Ave, Tech City"],
  contact_email: ["contact@abc.corp"],
  contact_phone: ["+1-555-0123"],
  timezone: ["UTC"],
  currency: ["USD"],
  currency_symbol: ["$"],
  app_name: ["NextJS Boilerplate"],
  app_name_short: ["SYS"],
  logo: ["/public/logo.png"],
  favicon: ["/favicon.ico"],
  footer_text: ["© 2026 ABc Corp", "© 2026 ABC Corp"],
  maintenance_message: ["System is undergoing scheduled maintenance."],
};

export async function seedSystemSettings(prisma: PrismaClient) {
  console.log("⚙️ Seeding System Settings...");

  const keepCategorySlugs = SETTING_CATEGORIES.map((category) => category.slug);
  const keepSettingKeys = SETTING_CATEGORIES.flatMap((category) =>
    category.settings.map((setting) => setting.key),
  );

  for (const category of SETTING_CATEGORIES) {
    const upsertedCategory = await prisma.systemSettingCategory.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        icon: category.icon,
        order: category.order,
      },
      create: {
        name: category.name,
        slug: category.slug,
        description: category.description,
        icon: category.icon,
        order: category.order,
      },
    });

    for (const [index, setting] of category.settings.entries()) {
      const isSensitive = setting.isSensitive ?? false;
      const existing = await prisma.systemSetting.findUnique({
        where: { key: setting.key },
      });

      if (!existing) {
        await prisma.systemSetting.create({
          data: {
            key: setting.key,
            value: setting.value,
            type: setting.type,
            description: setting.description,
            isSensitive,
            order: index + 1,
            categoryId: upsertedCategory.id,
          },
        });
        continue;
      }

      const boilerplate = BOILERPLATE_VALUES[setting.key] ?? [];
      const shouldReplaceValue =
        existing.value != null && boilerplate.includes(existing.value);

      await prisma.systemSetting.update({
        where: { key: setting.key },
        data: {
          type: setting.type,
          description: setting.description,
          isSensitive,
          order: index + 1,
          categoryId: upsertedCategory.id,
          ...(shouldReplaceValue ? { value: setting.value } : {}),
        },
      });
    }
  }

  await prisma.systemSetting.deleteMany({
    where: { key: { notIn: keepSettingKeys } },
  });
  await prisma.systemSettingCategory.deleteMany({
    where: { slug: { notIn: keepCategorySlugs } },
  });

  console.log("✅ System settings seeded.");
}
