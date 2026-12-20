import { prisma } from "@/lib/prisma";
import { LoyaltyTools } from "./loyalty-tools";

export const dynamic = "force-dynamic";

export default async function AdminLoyaltyPage() {
  const customers = await prisma.customer.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-4 p-4">
      <h1 className="text-2xl font-semibold tracking-tight">Loyalty</h1>
      {customers.length === 0 ? (
        <p className="text-sm text-muted-foreground">No customers yet.</p>
      ) : (
        <ul className="grid max-w-xl gap-3">
          {customers.map((customer) => (
            <li key={customer.id} className="space-y-2 rounded-xl border p-4 text-sm">
              <p className="text-base font-medium">{customer.name}</p>
              <p>{customer.phone}</p>
              <p>{customer.email}</p>
              <p>{customer.loyaltyPoints}/10 stamps</p>
              <LoyaltyTools customerId={customer.id} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
