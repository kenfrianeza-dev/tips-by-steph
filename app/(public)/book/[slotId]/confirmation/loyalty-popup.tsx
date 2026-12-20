"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/app/_components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/app/_components/ui/dialog";

export function LoyaltyPopup({ customerId }: { customerId: string }) {
  const [open, setOpen] = useState(true);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Download your loyalty card</DialogTitle>
          <DialogDescription>
            Keep this card. The shop scans it to add stamps.
          </DialogDescription>
        </DialogHeader>
        <Button asChild className="h-14">
          <Link href={`/loyalty/${customerId}`}>Open loyalty card</Link>
        </Button>
      </DialogContent>
    </Dialog>
  );
}
