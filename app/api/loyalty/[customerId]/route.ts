import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-api";
import { isUuid } from "@/lib/booking-rules";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  context: { params: Promise<{ customerId: string }> },
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { customerId } = await context.params;
  if (!isUuid(customerId)) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }

  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
    include: { stamps: { orderBy: { createdAt: "desc" }, take: 1 } },
  });
  if (!customer) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }

  return NextResponse.json({
    name: customer.name,
    phone: customer.phone,
    email: customer.email,
    points: customer.loyaltyPoints,
    lastVisit: customer.stamps[0]?.createdAt.toISOString() ?? null,
  });
}
