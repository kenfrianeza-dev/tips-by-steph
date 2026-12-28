import { notFound } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { ShopShell } from "@/app/_components/shop-shell";
import { LoyaltyService } from "@/domain/loyalty/loyalty.service";
import { ErrorCode, isAppErrorCode } from "@/lib/errors";
import { LoyaltyCard } from "./loyalty-card";
import { getAppSettings } from "@/lib/app-settings";

export const dynamic = "force-dynamic";

export default async function LoyaltyPage({
  params,
}: {
  params: Promise<{ customerId: string }>;
}) {
  const { customerId } = await params;

  let points: number;
  try {
    points = await LoyaltyService.getPublicPoints(customerId);
  } catch (error) {
    if (isAppErrorCode(error, ErrorCode.NOT_FOUND)) notFound();
    throw error;
  }

  const settings = await getAppSettings();

  return (
    <ShopShell>
      <Card className="rounded-2xl border-border shadow-[0_18px_50px_-24px_rgba(51,11,11,0.28)]">
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            Loyalty card
          </CardTitle>
          <CardDescription>Show this card at the shop so we can add your stamp.</CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
          <LoyaltyCard customerId={customerId} initialPoints={points} loyaltyGoal={settings.loyaltyGoal} />
        </CardContent>
      </Card>
    </ShopShell>
  );
}
