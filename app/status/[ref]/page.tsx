import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarClock } from "lucide-react";
import { Badge } from "@/app/_components/ui/badge";
import { Button } from "@/app/_components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { Separator } from "@/app/_components/ui/separator";
import { ShopShell } from "@/app/_components/shop-shell";
import { BookingService } from "@/domain/booking/booking.service";
import { ErrorCode, isAppErrorCode } from "@/lib/errors";

export const dynamic = "force-dynamic";

const labels = {
  PENDING: "Waiting for confirmation",
  APPROVED: "Confirmed",
  DECLINED: "Declined",
} as const;

const badgeVariant = {
  PENDING: "secondary",
  APPROVED: "default",
  DECLINED: "destructive",
} as const;

export default async function StatusPage({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;

  let reservation: Awaited<ReturnType<typeof BookingService.getPublicStatus>>;
  try {
    reservation = await BookingService.getPublicStatus(ref);
  } catch (error) {
    if (isAppErrorCode(error, ErrorCode.NOT_FOUND)) notFound();
    throw error;
  }

  return (
    <ShopShell>
      <Card className="rounded-2xl border-border shadow-[0_18px_50px_-24px_rgba(51,11,11,0.28)]">
        <CardHeader className="gap-3 p-4 sm:p-6">
          <Badge
            variant={badgeVariant[reservation.status]}
            className="w-fit normal-case tracking-normal"
          >
            {labels[reservation.status]}
          </Badge>
          <CardTitle className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            Booking status
          </CardTitle>
          <CardDescription className="flex items-center gap-2 text-sm leading-6">
            <CalendarClock />
            {reservation.scheduleLabel}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 p-4 pt-0 text-sm sm:p-6 sm:pt-0">
          <Separator />
          <div className="flex flex-col gap-1">
            <p className="text-muted-foreground">Name</p>
            <p className="font-medium">{reservation.customerName}</p>
          </div>
          <Separator />
          <div className="flex flex-col gap-1">
            <p className="text-muted-foreground">Service</p>
            <p className="font-medium">{reservation.service}</p>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 sm:p-6 sm:pt-0">
          <Button asChild variant="outline" className="h-11 w-full">
            <Link href="/">Back to booking</Link>
          </Button>
        </CardFooter>
      </Card>
    </ShopShell>
  );
}
