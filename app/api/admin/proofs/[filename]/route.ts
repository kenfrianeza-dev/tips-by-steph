import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-api";
import { readLocalProof } from "@/lib/proof-storage";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  context: { params: Promise<{ filename: string }> },
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { filename } = await context.params;
  const proof = await readLocalProof(filename);
  if (!proof) {
    return NextResponse.json({ error: "Proof not found" }, { status: 404 });
  }

  return new NextResponse(proof.bytes, {
    headers: {
      "Content-Type": proof.contentType,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
