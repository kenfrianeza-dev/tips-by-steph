"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/app/_components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/_components/ui/dialog";

export function LoyaltyPopup({ customerId }: { customerId: string }) {
  const [open, setOpen] = useState(true);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="shop-theme rounded-2xl border-border bg-card text-foreground">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Download your loyalty card</DialogTitle>
          <DialogDescription>
            Keep this card. The shop scans it to add stamps.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button asChild className="h-11 w-full">
            <Link href={`/loyalty/${customerId}`}>Open loyalty card</Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
