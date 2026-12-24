"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { QRCodeSVG } from "qrcode.react";
import QRCode from "qrcode";
import { Badge } from "@/app/_components/ui/badge";
import { Button } from "@/app/_components/ui/button";
import { Skeleton } from "@/app/_components/ui/skeleton";
import { cn } from "@/app/utils";
import { LOYALTY_GOAL } from "@/lib/booking-rules";

export function LoyaltyCard({
  customerId,
  initialPoints,
}: {
  customerId: string;
  initialPoints: number;
}) {
  const [url, setUrl] = useState("");
  const pointsQuery = useQuery({
    queryKey: ["loyalty-points", customerId],
    queryFn: async () => {
      const response = await fetch(`/api/loyalty/${customerId}/points`, { cache: "no-store" });
      if (!response.ok) throw new Error("Could not load stamps.");
      const data = await response.json();
      if (typeof data.points !== "number") throw new Error("Could not load stamps.");
      return data.points as number;
    },
    initialData: initialPoints,
    // refetchInterval: 15_000,
  });
  const points = pointsQuery.data;

  useEffect(() => {
    setUrl(`${window.location.origin}/loyalty/${customerId}`);
  }, [customerId]);

  async function download() {
    const value = url || `${window.location.origin}/loyalty/${customerId}`;
    const dataUrl = await QRCode.toDataURL(value, { width: 512, margin: 1 });
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = "loyalty-card.png";
    link.click();
  }

  const filled = Math.min(points, LOYALTY_GOAL);

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="grid grid-cols-5 gap-3">
        {Array.from({ length: LOYALTY_GOAL }, (_, index) => (
          <div
            key={index}
            className={cn(
              "aspect-square rounded-full border-2 border-border",
              index < filled ? "border-primary bg-primary" : "bg-secondary",
            )}
          />
        ))}
      </div>
      <div className="flex justify-center">
        <Badge variant="secondary" className="normal-case tracking-normal px-3 py-1 text-sm">
          {points}/{LOYALTY_GOAL} stamps
        </Badge>
      </div>
      {url ? (
        <div className="mx-auto w-[220px] max-w-full">
          <QRCodeSVG value={url} size={220} className="h-auto w-full" />
        </div>
      ) : (
        <Skeleton className="mx-auto size-[220px] max-w-full" />
      )}
      <Button type="button" className="h-11 w-full" onClick={download}>
        Download card
      </Button>
    </div>
  );
}
