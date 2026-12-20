import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { csrfRejection, requireAdmin } from "@/lib/admin-api";
import { isUuid, isWithinMs, STAMP_COOLDOWN_MS, STAMP_UNDO_MS } from "@/lib/booking-rules";

export const dynamic = "force-dynamic";

export async function POST(
  req: Request,
  context: { params: Promise<{ customerId: string }> },
) {
  const blocked = csrfRejection(req);
  if (blocked) return blocked;
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { customerId } = await context.params;
  if (!isUuid(customerId)) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }

  const result = await prisma.$transaction(async (tx) => {
    const rows = await tx.$queryRaw<Array<{ id: string; loyaltyPoints: number }>>`
      SELECT id, "loyaltyPoints" FROM "Customer" WHERE id::text = ${customerId} FOR UPDATE
    `;
    const customer = rows[0];
    if (!customer) return { error: "missing" as const };

    const last = await tx.stamp.findFirst({
      where: { customerId },
      orderBy: { createdAt: "desc" },
    });
    if (isWithinMs(last?.createdAt ?? null, Date.now(), STAMP_COOLDOWN_MS)) {
      return { error: "cooldown" as const };
    }

    const stamp = await tx.stamp.create({ data: { customerId } });
    const updated = await tx.customer.update({
      where: { id: customerId },
      data: { loyaltyPoints: { increment: 1 } },
    });
    return { stampId: stamp.id, points: updated.loyaltyPoints };
  });

  if ("error" in result && result.error === "missing") {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }
  if ("error" in result && result.error === "cooldown") {
    return NextResponse.json({ error: "Already stamped recently" }, { status: 429 });
  }
  return NextResponse.json(result);
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ customerId: string }> },
) {
  const blocked = csrfRejection(req);
  if (blocked) return blocked;
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { customerId } = await context.params;
  if (!isUuid(customerId)) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }

  const result = await prisma.$transaction(async (tx) => {
    const rows = await tx.$queryRaw<Array<{ id: string; loyaltyPoints: number }>>`
      SELECT id, "loyaltyPoints" FROM "Customer" WHERE id::text = ${customerId} FOR UPDATE
    `;
    const customer = rows[0];
    if (!customer) return { error: "missing" as const };

    const last = await tx.stamp.findFirst({
      where: { customerId },
      orderBy: { createdAt: "desc" },
    });
    if (!last || !isWithinMs(last.createdAt, Date.now(), STAMP_UNDO_MS)) {
      return { error: "expired" as const };
    }

    await tx.stamp.delete({ where: { id: last.id } });
    const updated = await tx.customer.update({
      where: { id: customerId },
      data: { loyaltyPoints: Math.max(0, customer.loyaltyPoints - 1) },
    });
    return { points: updated.loyaltyPoints };
  });

  if ("error" in result && result.error === "missing") {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }
  if ("error" in result && result.error === "expired") {
    return NextResponse.json({ error: "That stamp can no longer be undone." }, { status: 409 });
  }
  return NextResponse.json(result);
}
