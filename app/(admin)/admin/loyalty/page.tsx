import { prisma } from "@/lib/prisma";
import { LoyaltyList } from "./loyalty-list";

export const dynamic = "force-dynamic";

export default async function AdminLoyaltyPage() {
  const customers = await prisma.customer.findMany({
    orderBy: { createdAt: "desc" },
  });

  const items = customers.map((customer) => ({
    id: customer.id,
    name: customer.name,
    phone: customer.phone,
    email: customer.email,
    loyaltyPoints: customer.loyaltyPoints,
  }));

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
      <h1 className="text-2xl font-semibold tracking-tight">Client's Loyalty Card</h1>
      <LoyaltyList items={items} />
    </div>
  );
}
