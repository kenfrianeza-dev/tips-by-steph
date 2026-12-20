import { notFound } from "next/navigation";
import { ShopShell } from "@/app/_components/shop-shell";
import { prisma } from "@/lib/prisma";
import { isUuid } from "@/lib/booking-rules";
import { LoyaltyCard } from "./loyalty-card";

export const dynamic = "force-dynamic";

export default async function LoyaltyPage({
  params,
}: {
  params: Promise<{ customerId: string }>;
}) {
  const { customerId } = await params;
  if (!isUuid(customerId)) notFound();

  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
    select: { loyaltyPoints: true },
  });
  if (!customer) notFound();

  return (
    <ShopShell>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight">Loyalty card</h1>
        <LoyaltyCard customerId={customerId} initialPoints={customer.loyaltyPoints} />
      </div>
    </ShopShell>
  );
}
