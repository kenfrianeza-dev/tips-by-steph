"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Button } from "@/app/_components/ui/button";

export function LoyaltyTools({ customerId }: { customerId: string }) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState(`/loyalty/${customerId}`);

  useEffect(() => {
    setUrl(`${window.location.origin}/loyalty/${customerId}`);
  }, [customerId]);

  async function copy() {
    const value = `${window.location.origin}/loyalty/${customerId}`;
    await navigator.clipboard.writeText(value);
    setCopied(true);
  }

  async function download() {
    const value = `${window.location.origin}/loyalty/${customerId}`;
    const dataUrl = await QRCode.toDataURL(value, { width: 512, margin: 1 });
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `loyalty-${customerId}.png`;
    link.click();
  }

  return (
    <div className="space-y-2">
      <p className="break-all text-xs text-muted-foreground">{url || `/loyalty/${customerId}`}</p>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={copy}>
          {copied ? "Copied" : "Copy link"}
        </Button>
        <Button type="button" variant="outline" asChild>
          <a href={`/loyalty/${customerId}`} target="_blank" rel="noreferrer">
            Open card
          </a>
        </Button>
        <Button type="button" onClick={download}>
          Download
        </Button>
      </div>
    </div>
  );
}
