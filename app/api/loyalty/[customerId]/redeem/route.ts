import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { csrfRejection, requireAdmin } from "@/lib/admin-api";
import { writeAudit } from "@/lib/audit";
import { isUuid, LOYALTY_GOAL } from "@/lib/booking-rules";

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
    if (customer.loyaltyPoints < LOYALTY_GOAL) return { error: "short" as const };

    await tx.customer.update({
      where: { id: customerId },
      data: { loyaltyPoints: 0 },
    });
    await writeAudit(tx, {
      action: "REDEEM",
      entity: "Customer",
      entityId: customerId,
      customerId,
      userId: session.userId,
      meta: JSON.stringify({ previousPoints: customer.loyaltyPoints }),
    });
    return { points: 0 };
  });

  if ("error" in result && result.error === "missing") {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }
  if ("error" in result && result.error === "short") {
    return NextResponse.json({ error: "Not enough stamps to redeem." }, { status: 409 });
  }
  return NextResponse.json(result);
}
