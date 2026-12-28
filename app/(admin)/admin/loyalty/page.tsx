import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { ErrorCode, isAppErrorCode } from "@/lib/errors";
import { LoyaltyService } from "@/domain/loyalty/loyalty.service";
import { LoyaltyList } from "./loyalty-list";

export const dynamic = "force-dynamic";

export default async function AdminLoyaltyPage() {
  const session = await verifySession();
  if (!session) redirect("/");

  let customers;
  try {
    customers = await LoyaltyService.listCustomers(session.permissions);
  } catch (error) {
    if (isAppErrorCode(error, ErrorCode.FORBIDDEN)) {
      redirect("/unauthorized");
    }
    throw error;
  }

  const items = customers.map((customer) => ({
    id: customer.id,
    name: customer.name,
    phone: customer.phone,
    email: customer.email,
    loyaltyPoints: customer.loyaltyPoints,
  }));

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
      <h1 className="text-2xl font-semibold tracking-tight">Client&apos;s Loyalty Card</h1>
      <LoyaltyList items={items} />
    </div>
  );
}
