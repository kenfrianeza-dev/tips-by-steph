"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import QRCode from "qrcode";
import { Button } from "@/app/_components/ui/button";
import { LOYALTY_GOAL } from "@/lib/booking-rules";

export function LoyaltyCard({
  customerId,
  initialPoints,
}: {
  customerId: string;
  initialPoints: number;
}) {
  const [points, setPoints] = useState(initialPoints);
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(`${window.location.origin}/loyalty/${customerId}`);
  }, [customerId]);

  useEffect(() => {
    const timer = window.setInterval(async () => {
      const response = await fetch(`/api/loyalty/${customerId}/points`, { cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      if (typeof data.points === "number") setPoints(data.points);
    }, 15_000);
    return () => window.clearInterval(timer);
  }, [customerId]);

  async function download() {
    if (!url) return;
    const dataUrl = await QRCode.toDataURL(url, { width: 512, margin: 1 });
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = "loyalty-card.png";
    link.click();
  }

  const filled = Math.min(points, LOYALTY_GOAL);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-5 gap-3">
        {Array.from({ length: LOYALTY_GOAL }, (_, index) => (
          <div
            key={index}
            className={`aspect-square rounded-full border-2 ${
              index < filled ? "border-primary bg-primary" : "border-muted-foreground/40"
            }`}
          />
        ))}
      </div>
      <p className="text-center text-lg font-medium">
        {points}/{LOYALTY_GOAL}
      </p>
      {url ? (
        <div className="mx-auto w-[220px]">
          <QRCodeSVG value={url} size={220} />
        </div>
      ) : null}
      <Button type="button" className="h-14 w-full" onClick={download} disabled={!url}>
        Download card
      </Button>
    </div>
  );
}
