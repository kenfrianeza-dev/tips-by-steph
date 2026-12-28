import { NextResponse } from "next/server";
import { BookingService } from "@/domain/booking/booking.service";
import { appErrorResponse } from "@/lib/admin-api";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const result = await BookingService.createGuestBooking(req);
    return NextResponse.json(result);
  } catch (error) {
    return appErrorResponse(error) ?? NextResponse.json({ error: "Could not save the booking." }, { status: 500 });
  }
}
