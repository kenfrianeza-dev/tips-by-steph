import { NextResponse } from "next/server";
import { LoyaltyService } from "@/domain/loyalty/loyalty.service";
import { appErrorResponse, requireAdmin, unauthorizedResponse } from "@/lib/admin-api";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  context: { params: Promise<{ customerId: string }> },
) {
  const session = await requireAdmin();
  if (!session) return unauthorizedResponse();

  const { customerId } = await context.params;
  try {
    const customer = await LoyaltyService.getStaffCustomer(session.permissions, customerId);
    return NextResponse.json(customer);
  } catch (error) {
    return appErrorResponse(error) ?? NextResponse.json({ error: "Could not load customer." }, { status: 500 });
  }
}
