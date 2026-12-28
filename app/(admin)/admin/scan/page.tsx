import { redirect } from "next/navigation";
import { Container, ContainerHeader } from "@/app/_components/container";
import { verifySession } from "@/lib/auth";
import { LoyaltyPolicy } from "@/domain/loyalty/loyalty.policy";
import { getAppSettings } from "@/lib/app-settings";
import { ScanDesk } from "@/app/(admin)/admin/scan/_components";

export const dynamic = "force-dynamic";

export default async function ScanPage() {
  const session = await verifySession();
  if (!session) return null;
  if (!LoyaltyPolicy.viewScan(session.permissions)) redirect("/unauthorized");

  const settings = await getAppSettings();

  return (
    <Container className="space-y-4">
      <ContainerHeader
        title="Loyalty Card Scanner"
        description="Scan a client's QR code to stamp or redeem."
      />
      <ScanDesk loyaltyGoal={settings.loyaltyGoal} timezone={settings.timezone} />
    </Container>
  );
}
