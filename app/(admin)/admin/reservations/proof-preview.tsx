"use client";

import { EyeIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/_components/ui/dialog";

export function ProofPreview({
  src,
  customerName,
}: {
  src: string;
  customerName: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`View payment proof for ${customerName}`}
          className="group relative overflow-hidden rounded-md border border-border focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none cursor-pointer"
        >
          <img
            src={src}
            alt={`Payment proof for ${customerName}`}
            className="h-32 w-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center gap-1.5 bg-black/45 text-sm font-medium text-white backdrop-blur-[2px] transition-opacity md:bg-black/0 md:opacity-0 md:backdrop-blur-none md:group-hover:bg-black/50 md:group-hover:opacity-100 md:group-hover:backdrop-blur-[2px] md:group-focus-visible:bg-black/50 md:group-focus-visible:opacity-100 md:group-focus-visible:backdrop-blur-[2px]">
            <EyeIcon className="size-4" />
            Tap to view
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="overflow-hidden sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Payment proof</DialogTitle>
          <DialogDescription>{customerName}</DialogDescription>
        </DialogHeader>
        <img
          src={src}
          alt={`Payment proof for ${customerName}`}
          className="max-h-[75vh] w-full max-w-full object-contain"
        />
      </DialogContent>
    </Dialog>
  );
}
