"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Html5Qrcode } from "html5-qrcode";
import {
  CalendarClock,
  CircleAlertIcon,
  CircleCheckIcon,
  Gift,
  Mail,
  Phone,
  QrCode,
  Stamp,
  Undo2,
  User,
} from "lucide-react";
import { Alert, AlertTitle } from "@/app/_components/ui/alert";
import { Badge } from "@/app/_components/ui/badge";
import { Button } from "@/app/_components/ui/button";
import { Card } from "@/app/_components/ui/card";
import { Separator } from "@/app/_components/ui/separator";
import { Spinner } from "@/app/_components/ui/spinner";
import { InfoLine } from "@/app/(admin)/admin/_components/info-line";
import { cn } from "@/app/utils";
import { adminFetchHeaders } from "@/lib/csrf";
import { customerIdFromQr, formatDateTime, LOYALTY_GOAL, STAMP_UNDO_MS } from "@/lib/booking-rules";

type CustomerView = {
  name: string;
  phone: string;
  email: string;
  points: number;
  lastVisit: string | null;
};

type RecentScan = {
  key: string;
  customerId: string;
  name: string;
  stampedAt?: number;
  undone?: boolean;
};

async function fetchCustomer(customerId: string) {
  const response = await fetch(`/api/loyalty/${customerId}`);
  if (response.status === 401) throw new Error("Sign in again to look up this card.");
  if (response.status === 403) throw new Error("You do not have permission to look up this card.");
  if (!response.ok) throw new Error("Customer not found");
  return (await response.json()) as CustomerView;
}

async function readError(response: Response, fallback: string) {
  const data = await response.json().catch(() => ({}));
  throw new Error(data.error || fallback);
}

function isAbortError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    (error as { name: unknown }).name === "AbortError"
  );
}

let mediaPlayGuarded = false;

function guardInterruptedMediaPlay() {
  if (mediaPlayGuarded || typeof HTMLMediaElement === "undefined") return;
  mediaPlayGuarded = true;
  const originalPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function play() {
    return originalPlay.call(this).catch((error: unknown) => {
      if (isAbortError(error)) return;
      throw error;
    });
  };
}

async function stopScanner(scanner: Html5Qrcode | null) {
  if (!scanner) return;
  try {
    await scanner.stop();
  } catch {
    // Scanner may still be starting, already stopped, or the view is gone.
  }
  try {
    scanner.clear();
  } catch {
    // Clear fails while a scan is ongoing or after the reader node is removed.
  }
}

export function ScanDesk() {
  const queryClient = useQueryClient();
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const busy = useRef(false);
  const onScan = useRef<(text: string) => void>(() => {});
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [recent, setRecent] = useState<RecentScan[]>([]);
  const [now, setNow] = useState(Date.now());

  const customerQuery = useQuery({
    queryKey: ["loyalty-customer", customerId],
    queryFn: () => fetchCustomer(customerId!),
    enabled: Boolean(customerId),
  });
  const customer = customerQuery.data ?? null;
  const scanned = Boolean(customer && customerId);
  const undoable = recent.find(
    (item) => Boolean(item.stampedAt) && !item.undone && now - (item.stampedAt ?? 0) < STAMP_UNDO_MS,
  );

  const stamp = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/loyalty/${id}/stamp`, {
        method: "POST",
        headers: adminFetchHeaders(),
      });
      if (!response.ok) await readError(response, "Could not add a stamp.");
      return (await response.json()) as { points: number };
    },
    onSuccess: (data, id) => {
      queryClient.setQueryData<CustomerView>(["loyalty-customer", id], (current) =>
        current ? { ...current, points: data.points, lastVisit: new Date().toISOString() } : current,
      );
      setRecent((items) => {
        const index = items.findIndex((item) => item.customerId === id);
        if (index === -1) return items;
        return items.map((item, itemIndex) =>
          itemIndex === index ? { ...item, stampedAt: Date.now(), undone: false } : item,
        );
      });
      setError("");
      setMessage("Stamp added");
      navigator.vibrate?.(40);
    },
    onError: (err) => {
      setMessage("");
      setError(err.message || "Could not add a stamp.");
    },
  });

  const undo = useMutation({
    mutationFn: async (item: RecentScan) => {
      const response = await fetch(`/api/loyalty/${item.customerId}/stamp`, {
        method: "DELETE",
        headers: adminFetchHeaders(),
      });
      if (!response.ok) await readError(response, "That stamp can no longer be undone.");
      const data = (await response.json()) as { points: number };
      return { item, points: data.points };
    },
    onSuccess: async ({ item, points }) => {
      setRecent((items) => items.map((row) => (row.key === item.key ? { ...row, undone: true } : row)));
      queryClient.setQueryData<CustomerView>(["loyalty-customer", item.customerId], (current) =>
        current ? { ...current, points } : current,
      );
      setError("");
      setMessage("Stamp undone");
      await queryClient.invalidateQueries({ queryKey: ["loyalty-customer", item.customerId] });
    },
    onError: (err) => {
      setMessage("");
      setError(err.message || "That stamp can no longer be undone.");
    },
  });

  const redeem = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/loyalty/${id}/redeem`, {
        method: "POST",
        headers: adminFetchHeaders(),
      });
      if (!response.ok) await readError(response, "Could not redeem.");
      return (await response.json()) as { points: number };
    },
    onSuccess: (data, id) => {
      queryClient.setQueryData<CustomerView>(["loyalty-customer", id], (current) =>
        current ? { ...current, points: data.points } : current,
      );
      setError("");
      setMessage("Redeemed");
    },
    onError: (err) => {
      setMessage("");
      setError(err.message || "Could not redeem.");
    },
  });

  const pending = stamp.isPending || redeem.isPending || undo.isPending;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  async function resume() {
    busy.current = false;
    setCustomerId(null);
    setError("");
    setMessage("");
    try {
      scannerRef.current?.resume();
    } catch {
      // Scanner is already running.
    }
  }

  onScan.current = async (text: string) => {
    if (busy.current) return;
    busy.current = true;
    try {
      scannerRef.current?.pause(true);
    } catch {
      // Pause is optional if the camera already stopped.
    }

    const id = customerIdFromQr(text);
    if (!id) {
      setCustomerId(null);
      setError("That QR code is not a loyalty card.");
      return;
    }

    try {
      const data = await queryClient.fetchQuery({
        queryKey: ["loyalty-customer", id],
        queryFn: () => fetchCustomer(id),
      });
      setCustomerId(id);
      setError("");
      setRecent((items) => [{ key: crypto.randomUUID(), customerId: id, name: data.name }, ...items].slice(0, 5));
    } catch (err) {
      setCustomerId(null);
      setError(err instanceof Error ? err.message : "Customer not found");
    }
  };

  useLayoutEffect(() => {
    guardInterruptedMediaPlay();
    let cancelled = false;
    let scanner: Html5Qrcode | null = null;

    const startPromise = (async () => {
      const { Html5Qrcode } = await import("html5-qrcode");
      if (cancelled || !document.getElementById("qr-reader")) return;
      scanner = new Html5Qrcode("qr-reader");
      scannerRef.current = scanner;
      await scanner.start(
        { facingMode: "environment" },
        { fps: 8, qrbox: { width: 220, height: 220 } },
        (decoded) => {
          void onScan.current(decoded);
        },
        () => {},
      );
      if (cancelled) {
        await stopScanner(scanner);
        if (scannerRef.current === scanner) scannerRef.current = null;
      }
    })();

    startPromise.catch(() => {
      if (!cancelled) setError("Camera is unavailable. Use HTTPS and allow camera access.");
    });

    return () => {
      cancelled = true;
      scannerRef.current = null;
      void startPromise.finally(() => {
        void stopScanner(scanner);
      });
    };
  }, []);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
      <h1 className="text-2xl font-semibold tracking-tight">Loyalty Card Scanner</h1>
      <div
        className={cn(
          "mx-auto flex w-full flex-col items-center gap-4",
          scanned ? "max-w-4xl md:flex-row md:items-start md:justify-center" : "max-w-md",
        )}
      >
        <div
          id="qr-reader"
          className="w-full max-w-md shrink-0 overflow-hidden rounded-xl bg-black [&_video]:h-auto [&_video]:w-full"
        />
        <div className="flex w-full max-w-md flex-col gap-4">
          {error ? (
            <Alert variant={error === "Already stamped recently" ? "warning" : "destructive"}>
              <CircleAlertIcon />
              <AlertTitle>{error}</AlertTitle>
            </Alert>
          ) : null}
          {message ? (
            <Alert variant="success">
              <CircleCheckIcon />
              <AlertTitle>{message}</AlertTitle>
            </Alert>
          ) : null}
          {customer && customerId ? (
            <Card className="flex flex-col gap-2 p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <User className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                    <p className="shrink-0 truncate text-sm font-medium leading-5">
                      {customer.name}
                    </p>
                    <p
                      className="min-w-0 truncate font-mono text-xs text-muted-foreground"
                      title={customerId}
                    >
                      ({customerId.substring(0, 16)}...)
                    </p>
                  </div>
                  <InfoLine icon={Phone} className="text-sm leading-4">
                    {customer.phone}
                  </InfoLine>
                  <InfoLine icon={Mail} className="text-sm leading-4">
                    {customer.email}
                  </InfoLine>
                  <InfoLine icon={Stamp} className="text-sm leading-4">
                    {customer.points}/{LOYALTY_GOAL} stamps
                  </InfoLine>
                </div>
                <Badge variant={customer.points >= LOYALTY_GOAL ? "active" : "secondary"}>
                  {customer.points >= LOYALTY_GOAL ? "READY" : "COLLECTING"}
                </Badge>
              </div>
              <InfoLine icon={Gift} className="text-xs leading-4 text-muted-foreground">
                {customer.points >= LOYALTY_GOAL
                  ? "Ready to redeem a reward"
                  : "Collecting stamps toward a reward"}
              </InfoLine>
              <InfoLine icon={CalendarClock} wrap className="text-xs leading-4 text-muted-foreground">
                {customer.lastVisit
                  ? `Last visit ${formatDateTime(customer.lastVisit)}`
                  : "No visits yet"}
              </InfoLine>
              <Separator className="my-1" />
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  className="h-9 flex-1"
                  disabled={pending}
                  onClick={() => {
                    if (!customerId) return;
                    setMessage("");
                    stamp.mutate(customerId);
                  }}
                >
                  {stamp.isPending ? <Spinner data-icon="inline-start" /> : <Stamp data-icon="inline-start" />}
                  +1 Stamp
                </Button>
                {customer.points >= LOYALTY_GOAL ? (
                  <Button
                    type="button"
                    variant="outline"
                    className="h-9 flex-1"
                    disabled={pending}
                    onClick={() => {
                      if (!customerId) return;
                      redeem.mutate(customerId);
                    }}
                  >
                    {redeem.isPending ? <Spinner data-icon="inline-start" /> : <Gift data-icon="inline-start" />}
                    Redeem
                  </Button>
                ) : null}
              </div>
            </Card>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={resume}>
              <QrCode data-icon="inline-start" />
              Scan next
            </Button>
            {undoable ? (
              <Button
                type="button"
                variant="outline"
                disabled={pending}
                onClick={() => undo.mutate(undoable)}
              >
                {undo.isPending ? <Spinner data-icon="inline-start" /> : <Undo2 data-icon="inline-start" />}
                Undo
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
