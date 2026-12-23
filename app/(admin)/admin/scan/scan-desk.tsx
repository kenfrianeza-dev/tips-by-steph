"use client";

import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Html5Qrcode } from "html5-qrcode";
import { Button } from "@/app/_components/ui/button";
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
  if (!response.ok) throw new Error("Customer not found");
  return (await response.json()) as CustomerView;
}

async function readError(response: Response, fallback: string) {
  const data = await response.json().catch(() => ({}));
  throw new Error(data.error || fallback);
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
        current ? { ...current, points: data.points } : current,
      );
      setRecent((items) =>
        items.map((item, index) => (index === 0 ? { ...item, stampedAt: Date.now() } : item)),
      );
      setMessage("Stamp added");
      navigator.vibrate?.(40);
    },
    onError: (err) => {
      setError(err.message || "Could not add a stamp.");
    },
  });

  const undo = useMutation({
    mutationFn: async (item: RecentScan) => {
      const response = await fetch(`/api/loyalty/${item.customerId}/stamp`, {
        method: "DELETE",
        headers: adminFetchHeaders(),
      });
      if (!response.ok) throw new Error("That stamp can no longer be undone.");
      const data = (await response.json()) as { points: number };
      return { item, points: data.points };
    },
    onSuccess: ({ item, points }) => {
      setRecent((items) => items.map((row) => (row.key === item.key ? { ...row, undone: true } : row)));
      queryClient.setQueryData<CustomerView>(["loyalty-customer", item.customerId], (current) =>
        current ? { ...current, points } : current,
      );
    },
    onError: (err) => {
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
      setMessage("Redeemed");
    },
    onError: (err) => {
      setError(err.message || "Could not redeem.");
    },
  });

  const pending = stamp.isPending || redeem.isPending;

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
      setError("Customer not found");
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
    } catch {
      setCustomerId(null);
      setError("Customer not found");
    }
  };

  useEffect(() => {
    let stopped = false;
    let scanner: Html5Qrcode | null = null;

    async function start() {
      const { Html5Qrcode } = await import("html5-qrcode");
      if (stopped) return;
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
    }

    start().catch(() => {
      if (!stopped) setError("Camera is unavailable. Use HTTPS and allow camera access.");
    });

    return () => {
      stopped = true;
      scanner?.stop().catch(() => {});
    };
  }, []);

  return (
    <div className="flex flex-col gap-4 p-4">
      <h1 className="text-2xl font-semibold tracking-tight">Scan</h1>
      <div id="qr-reader" className="w-full overflow-hidden rounded-xl bg-black [&_video]:w-full" />
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {message ? <p className="text-sm">{message}</p> : null}
      {customer ? (
        <div className="space-y-3 rounded-xl border p-4">
          <p className="text-lg font-medium">{customer.name}</p>
          <p className="text-sm">{customer.phone}</p>
          <p className="text-sm">{customer.email}</p>
          <p className="text-sm">
            {customer.points}/{LOYALTY_GOAL} stamps
          </p>
          <p className="text-sm text-muted-foreground">
            {customer.lastVisit
              ? `Last visit ${formatDateTime(customer.lastVisit)}`
              : "No visits yet"}
          </p>
          <Button
            type="button"
            className="h-14 w-full text-base"
            disabled={pending}
            onClick={() => {
              if (!customerId) return;
              setMessage("");
              stamp.mutate(customerId);
            }}
          >
            +1 Stamp
          </Button>
          {customer.points >= LOYALTY_GOAL ? (
            <Button
              type="button"
              variant="outline"
              className="h-14 w-full"
              disabled={pending}
              onClick={() => {
                if (!customerId) return;
                redeem.mutate(customerId);
              }}
            >
              Redeem
            </Button>
          ) : null}
        </div>
      ) : null}
      <Button type="button" variant="outline" className="h-14" onClick={resume}>
        Scan next
      </Button>
      <ul className="space-y-2">
        {recent.map((item) => {
          const canUndo = Boolean(item.stampedAt) && !item.undone && now - (item.stampedAt ?? 0) < STAMP_UNDO_MS;
          return (
            <li key={item.key} className="flex items-center justify-between gap-2 text-sm">
              <span>{item.name}</span>
              {canUndo ? (
                <Button type="button" variant="ghost" onClick={() => undo.mutate(item)}>
                  Undo
                </Button>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
