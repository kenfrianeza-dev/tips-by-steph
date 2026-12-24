"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { CheckIcon, XIcon } from "lucide-react";
import { Button } from "@/app/_components/ui/button";
import { Spinner } from "@/app/_components/ui/spinner";
import { adminFetchHeaders } from "@/lib/csrf";

export function ReservationActions({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const update = useMutation({
    mutationFn: async (next: "APPROVED" | "DECLINED") => {
      const response = await fetch(`/api/reservations/${id}/status`, {
        method: "PUT",
        headers: adminFetchHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ status: next }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "Could not update this booking.");
      }
      return data as { status: string; reason?: string };
    },
    onSuccess: (data) => {
      if (data.reason) setError(data.reason);
      router.refresh();
    },
    onError: (err) => {
      setError(err.message || "Could not update this booking.");
    },
  });

  if (status !== "PENDING") return null;

  return (
    <div className="flex w-full flex-col gap-2">
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <div className="flex gap-2">
        <Button
          type="button"
          className="h-9 flex-1"
          disabled={update.isPending}
          onClick={() => {
            setError("");
            update.mutate("APPROVED");
          }}
        >
          {update.isPending && update.variables === "APPROVED" ? (
            <Spinner data-icon="inline-start" />
          ) : (
            <CheckIcon data-icon="inline-start" />
          )}
          Approve
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-9 flex-1"
          disabled={update.isPending}
          onClick={() => {
            setError("");
            update.mutate("DECLINED");
          }}
        >
          {update.isPending && update.variables === "DECLINED" ? (
            <Spinner data-icon="inline-start" />
          ) : (
            <XIcon data-icon="inline-start" />
          )}
          Decline
        </Button>
      </div>
    </div>
  );
}
