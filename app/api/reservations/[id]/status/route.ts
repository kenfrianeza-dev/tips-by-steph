import { NextResponse } from "next/server";
import { ReservationsService } from "@/domain/reservations/reservations.service";
import {
  appErrorResponse,
  csrfRejection,
  requireAdmin,
  unauthorizedResponse,
} from "@/lib/admin-api";

export const dynamic = "force-dynamic";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const blocked = csrfRejection(req);
  if (blocked) return blocked;
  const session = await requireAdmin();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const body = await req.json().catch(() => null);

  try {
    const result = await ReservationsService.updateStatus(
      session.permissions,
      session.userId,
      id,
      body?.status,
    );
    return NextResponse.json(result);
  } catch (error) {
    return appErrorResponse(error) ?? NextResponse.json({ error: "Could not update the reservation." }, { status: 500 });
  }
}
