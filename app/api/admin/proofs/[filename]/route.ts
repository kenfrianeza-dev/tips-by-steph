import { NextResponse } from "next/server";
import { ReservationsService } from "@/domain/reservations/reservations.service";
import { appErrorResponse, requireAdmin, unauthorizedResponse } from "@/lib/admin-api";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  context: { params: Promise<{ filename: string }> },
) {
  const session = await requireAdmin();
  if (!session) return unauthorizedResponse();

  const { filename } = await context.params;
  try {
    const proof = await ReservationsService.readProof(session.permissions, filename);
    return new NextResponse(proof.bytes, {
      headers: {
        "Content-Type": proof.contentType,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    return appErrorResponse(error) ?? NextResponse.json({ error: "Proof not found" }, { status: 500 });
  }
}
