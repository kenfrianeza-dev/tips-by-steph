"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Download, ExternalLink, Link } from "lucide-react";
import QRCode from "qrcode";
import { Button } from "@/app/_components/ui/button";
import { InfoLine } from "@/app/(admin)/admin/_components/info-line";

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
    <div className="flex flex-col gap-2">
      <InfoLine
        icon={Link}
        className="text-xs leading-4 text-muted-foreground"
        title={url || `/loyalty/${customerId}`}
      >
        {url || `/loyalty/${customerId}`}
      </InfoLine>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" className="h-9 min-w-32 flex-1" onClick={copy}>
          {copied ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
          {copied ? "Copied" : "Copy link"}
        </Button>
        <Button type="button" variant="outline" className="h-9 min-w-32 flex-1" asChild>
          <a href={`/loyalty/${customerId}`} target="_blank" rel="noreferrer">
            <ExternalLink data-icon="inline-start" />
            Open card
          </a>
        </Button>
        <Button type="button" className="h-9 min-w-32 flex-1" onClick={download}>
          <Download data-icon="inline-start" />
          Download
        </Button>
      </div>
    </div>
  );
}
