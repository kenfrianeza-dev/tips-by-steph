import { NextResponse } from "next/server";
import { LoyaltyService } from "@/domain/loyalty/loyalty.service";
import { appErrorResponse } from "@/lib/admin-api";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  context: { params: Promise<{ customerId: string }> },
) {
  const { customerId } = await context.params;
  try {
    const points = await LoyaltyService.getPublicPoints(customerId);
    return NextResponse.json({ points });
  } catch (error) {
    return appErrorResponse(error) ?? NextResponse.json({ error: "Could not load stamps." }, { status: 500 });
  }
}
