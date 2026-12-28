import { redirect } from "next/navigation";
import { Container, ContainerHeader } from "@/app/_components/container";
import { verifySession } from "@/lib/auth";
import { ErrorCode, isAppErrorCode } from "@/lib/errors";
import { LoyaltyService } from "@/domain/loyalty/loyalty.service";
import { LoyaltyList } from "@/app/(admin)/admin/loyalty/_components";
import { getAppSettings } from "@/lib/app-settings";

export const dynamic = "force-dynamic";

export default async function AdminLoyaltyPage() {
  const session = await verifySession();
  if (!session) return null;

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

  const settings = await getAppSettings();

  return (
    <Container className="space-y-4">
      <ContainerHeader
        title="Client's Loyalty Card"
        description="View client stamp cards and loyalty progress."
      />
      <LoyaltyList items={items} loyaltyGoal={settings.loyaltyGoal} />
    </Container>
  );
}
