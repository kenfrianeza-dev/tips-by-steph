import { CalendarHeart, Info, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/app/_components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/app/_components/ui/empty";
import { Separator } from "@/app/_components/ui/separator";
import { BookingService } from "@/domain/booking/booking.service";
import { AvailabilityCalendar } from "./_components/availability-calendar";
import { BookingProgress } from "./_components/booking-progress";

export const dynamic = "force-dynamic";

export default async function LandingPage() {
  const days = await BookingService.getPublicAvailability();
  const hasOpenDay = days.some((day) => day.state === "available");

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <BookingProgress step={1} />

      <Card className="rounded-2xl border-border">
        <CardHeader className="gap-1 space-y-0 p-4 pb-3 sm:px-6 sm:pt-5 sm:pb-3">
          <CardTitle className="font-serif text-2xl font-semibold tracking-tight leading-none sm:text-3xl sm:leading-none">
            Book a visit
          </CardTitle>
          <CardDescription className="text-sm leading-5">
            Choose an open day, then pick a time that suits you.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 p-4 pt-0 sm:px-4 sm:pb-4 sm:pt-0">
          <Alert variant="default" className="bg-secondary/40 border-none">
            <Info />
            <AlertTitle>No account needed</AlertTitle>
            <AlertDescription>
              You can book a visit without creating an account.
            </AlertDescription>
          </Alert>
          <Separator />
          {days.length === 0 ? (
            <Empty className="border border-dashed border-border bg-secondary/40 p-6">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <CalendarHeart />
                </EmptyMedia>
                <EmptyTitle className="font-serif text-xl">No open times yet</EmptyTitle>
                <EmptyDescription>
                  New appointments open through the week. Check back soon — we would love to see you.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <div className="flex flex-col gap-4">
              {!hasOpenDay ? (
                <Alert>
                  <Sparkles />
                  <AlertTitle>Every published day is booked</AlertTitle>
                  <AlertDescription>
                    Check back soon. New times appear here as soon as they open.
                  </AlertDescription>
                </Alert>
              ) : null}
              <AvailabilityCalendar days={days} />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
