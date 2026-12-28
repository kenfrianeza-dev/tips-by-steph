import { NextResponse } from "next/server";
import { LoyaltyService } from "@/domain/loyalty/loyalty.service";
import {
  appErrorResponse,
  csrfRejection,
  requireAdmin,
  unauthorizedResponse,
} from "@/lib/admin-api";

export const dynamic = "force-dynamic";

export async function POST(
  req: Request,
  context: { params: Promise<{ customerId: string }> },
) {
  const blocked = csrfRejection(req);
  if (blocked) return blocked;
  const session = await requireAdmin();
  if (!session) return unauthorizedResponse();

  const { customerId } = await context.params;
  try {
    const result = await LoyaltyService.stamp(session.permissions, customerId);
    return NextResponse.json(result);
  } catch (error) {
    return appErrorResponse(error) ?? NextResponse.json({ error: "Could not add a stamp." }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ customerId: string }> },
) {
  const blocked = csrfRejection(req);
  if (blocked) return blocked;
  const session = await requireAdmin();
  if (!session) return unauthorizedResponse();

  const { customerId } = await context.params;
  try {
    const result = await LoyaltyService.undoStamp(session.permissions, customerId);
    return NextResponse.json(result);
  } catch (error) {
    return appErrorResponse(error) ?? NextResponse.json({ error: "Could not undo the stamp." }, { status: 500 });
  }
}
