"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/_components/ui/button";
import { adminFetchHeaders } from "@/lib/csrf";

export function ReservationActions({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  if (status !== "PENDING") return null;

  async function update(next: "APPROVED" | "DECLINED") {
    setPending(true);
    setError("");
    const response = await fetch(`/api/reservations/${id}/status`, {
      method: "PUT",
      headers: adminFetchHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ status: next }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      setError(data.error || "Could not update this booking.");
      setPending(false);
      return;
    }
    if (data.reason) setError(data.reason);
    setPending(false);
    router.refresh();
  }

  return (
    <div className="flex w-full flex-col gap-2">
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <div className="flex gap-2">
        <Button type="button" className="h-9 flex-1" disabled={pending} onClick={() => update("APPROVED")}>
          Approve
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-9 flex-1"
          disabled={pending}
          onClick={() => update("DECLINED")}
        >
          Decline
        </Button>
      </div>
    </div>
  );
}
