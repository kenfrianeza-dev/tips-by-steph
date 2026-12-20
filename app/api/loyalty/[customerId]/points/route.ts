import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isUuid } from "@/lib/booking-rules";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  context: { params: Promise<{ customerId: string }> },
) {
  const { customerId } = await context.params;
  if (!isUuid(customerId)) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }

  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
    select: { loyaltyPoints: true },
  });
  if (!customer) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }

  return NextResponse.json({ points: customer.loyaltyPoints });
}
