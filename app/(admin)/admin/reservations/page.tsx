import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { ErrorCode, isAppErrorCode } from "@/lib/errors";
import { ReservationsService } from "@/domain/reservations/reservations.service";
import { ReservationsList } from "./reservations-list";

export const dynamic = "force-dynamic";

export default async function ReservationsPage() {
  const session = await verifySession();
  if (!session) redirect("/");

  let items;
  try {
    items = await ReservationsService.list(session.permissions);
  } catch (error) {
    if (isAppErrorCode(error, ErrorCode.FORBIDDEN)) {
      redirect("/unauthorized");
    }
    throw error;
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
      <h1 className="text-2xl font-semibold tracking-tight">Reservations</h1>
      <ReservationsList items={items} />
    </div>
  );
}
