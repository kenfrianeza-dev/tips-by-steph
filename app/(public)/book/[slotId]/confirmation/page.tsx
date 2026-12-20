import Link from "next/link";
import { Button } from "@/app/_components/ui/button";
import { isUuid } from "@/lib/booking-rules";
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
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Request received</h1>
        <p className="text-sm text-muted-foreground">
          We will confirm after checking your GCash screenshot.
        </p>
      </div>
      {reservationId ? (
        <Button asChild className="h-14 w-full">
          <Link href={`/status/${reservationId}`}>Check booking status</Link>
        </Button>
      ) : (
        <p className="text-sm text-muted-foreground">Save this page if you need the status link later.</p>
      )}
      {customerId ? <LoyaltyPopup customerId={customerId} /> : null}
    </div>
  );
}
