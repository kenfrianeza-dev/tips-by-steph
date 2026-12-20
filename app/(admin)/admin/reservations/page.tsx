import { prisma } from "@/lib/prisma";
import { formatDateTime, formatSlotDate, formatSlotTime } from "@/lib/booking-rules";
import { signProofUrl } from "@/lib/proof-storage";
import { Badge } from "@/app/_components/ui/badge";
import { Card } from "@/app/_components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/app/_components/ui/empty";
import { Separator } from "@/app/_components/ui/separator";
import { ProofPreview } from "./proof-preview";
import { ReservationActions } from "./reservation-actions";

export const dynamic = "force-dynamic";

function statusVariant(status: string) {
  if (status === "APPROVED") return "active" as const;
  if (status === "DECLINED") return "destructive" as const;
  return "secondary" as const;
}

export default async function ReservationsPage() {
  const reservations = await prisma.reservation.findMany({
    include: { customer: true, slot: true },
    orderBy: { createdAt: "desc" },
  });
  const proofs = await Promise.all(reservations.map((item) => signProofUrl(item.proofUrl)));

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
      <h1 className="text-2xl font-semibold tracking-tight">Reservations</h1>
      {reservations.length === 0 ? (
        <Empty className="border border-border">
          <EmptyHeader>
            <EmptyTitle>No bookings yet</EmptyTitle>
            <EmptyDescription>New requests will show up here for review.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {reservations.map((reservation, index) => (
            <li key={reservation.id}>
              <Card className="flex h-full flex-col gap-2 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-center gap-1">
                      <p className="shrink-0 truncate text-sm font-medium leading-5">
                        {reservation.customer.name}
                      </p>
                      <p
                        className="min-w-0 truncate font-mono text-xs text-muted-foreground hover:underline active:underline"
                        title={reservation.customer.id}
                      >
                        ({reservation.customer.id.substring(0, 16)}...)
                      </p>
                    </div>
                    <p className="truncate text-sm leading-4">
                      {reservation.customer.phone}
                    </p>
                    <p className="truncate text-sm leading-4">
                      {reservation.customer.email}
                    </p>
                    <p className="truncate text-sm leading-4">
                      {reservation.service}
                    </p>  
                  </div>
                  <Badge variant={statusVariant(reservation.status)}>
                    {reservation.status}
                  </Badge>
                </div>
                <p className="text-xs leading-4 text-muted-foreground">
                  Scheduled on {formatSlotDate(reservation.slot.date)} at {formatSlotTime(reservation.slot.time)}
                  {" · "}
                  Created booking at {formatDateTime(reservation.createdAt)}
                </p>
                <Separator className="my-1"/>
                <p className="text-sm font-medium leading-4">Proof of payment screenshot:</p>
                {proofs[index] ? (
                  <ProofPreview
                    src={proofs[index]}
                    customerName={reservation.customer.name}
                  />
                ) : (
                  <div className="overflow-hidden sm:max-w-3xl sm:min-h-32 bg-foreground/5 p-2 rounded-md flex items-center justify-center">
                    <p className="text-center text-xs text-muted-foreground">Proof unavailable</p>
                  </div>
                )}
                {reservation.status === "PENDING" ? (
                  <ReservationActions id={reservation.id} status={reservation.status} />
                ) : null}
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
