import { NextResponse } from "next/server";
import { requireAdmin, unauthorizedResponse } from "@/lib/admin-api";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return unauthorizedResponse();
  return NextResponse.json({ ok: true });
}
