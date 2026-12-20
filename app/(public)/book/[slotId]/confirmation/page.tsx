import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/app/_components/ui/alert";
import { Button } from "@/app/_components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { isUuid } from "@/lib/booking-rules";
import { BookingProgress } from "../../../_components/booking-progress";
import { LoyaltyPopup } from "./loyalty-popup";

export const dynamic = "force-dynamic";

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; customer?: string }>;
}) {
  const { ref, customer } = await searchParams;
  const reservationId = ref && isUuid(ref) ? ref : null;
  const customerId = customer && isUuid(customer) ? customer : null;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <BookingProgress step={3} />
      <Card className="rounded-2xl border-border shadow-[0_18px_50px_-24px_rgba(51,11,11,0.28)]">
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            Request received
          </CardTitle>
          <CardDescription className="text-sm leading-6">
            We will confirm after checking your cashless payment screenshot.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
          <Alert>
            <Sparkles />
            <AlertTitle>Your visit is on hold</AlertTitle>
            <AlertDescription>
              {reservationId
                ? "Keep the status link handy. We will confirm once the payment screenshot is reviewed."
                : "Save this page if you need the status link later."}
            </AlertDescription>
          </Alert>
        </CardContent>
        <CardFooter className="flex flex-col gap-2 p-4 pt-0 sm:p-6 sm:pt-0">
          {reservationId ? (
            <Button asChild className="h-11 w-full text-base">
              <Link href={`/status/${reservationId}`}>Check booking status</Link>
            </Button>
          ) : null}
          <Button asChild variant="outline" className="h-11 w-full">
            <Link href="/">Book another visit</Link>
          </Button>
        </CardFooter>
      </Card>
      {customerId ? <LoyaltyPopup customerId={customerId} /> : null}
    </div>
  );
}
