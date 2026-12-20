"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/_components/ui/button";
import { Input } from "@/app/_components/ui/input";
import {
  isProofTooLarge,
  isValidEmail,
  isValidName,
  isValidPhone,
  PROOF_MAX_BYTES,
  SERVICES,
} from "@/lib/booking-rules";

export function BookingForm({ slotId }: { slotId: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(SERVICES[0]);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const fileTooBig = file ? isProofTooLarge(file.size) : false;
  const emailOk = isValidEmail(email);
  const canSubmit =
    isValidName(name) && isValidPhone(phone) && emailOk && Boolean(file) && !fileTooBig && !pending;

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!file || fileTooBig || !canSubmit) return;
    setPending(true);
    setError("");

    const body = new FormData();
    body.set("name", name.trim());
    body.set("phone", phone.trim());
    body.set("email", email.trim());
    body.set("service", service);
    body.set("slotId", slotId);
    body.set("proof", file);

    const response = await fetch("/api/book", { method: "POST", body });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      setError(data.error || "Could not save the booking.");
      setPending(false);
      return;
    }

    router.push(
      `/book/${slotId}/confirmation?ref=${data.reservationId}&customer=${data.customerId}`,
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block space-y-1 text-sm">
        <span>Name</span>
        <Input
          name="name"
          maxLength={100}
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </label>
      <label className="block space-y-1 text-sm">
        <span>Mobile number</span>
        <Input
          name="phone"
          inputMode="tel"
          maxLength={11}
          placeholder="09XXXXXXXXX"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          required
        />
      </label>
      <label className="block space-y-1 text-sm">
        <span>Email</span>
        <Input
          name="email"
          type="email"
          inputMode="email"
          maxLength={254}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </label>
      <label className="block space-y-1 text-sm">
        <span>Service</span>
        <select
          name="service"
          value={service}
          onChange={(event) => setService(event.target.value)}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
        >
          {SERVICES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="block space-y-1 text-sm">
        <span>GCash screenshot</span>
        <Input
          name="proof"
          type="file"
          accept="image/png,image/jpeg"
          capture="environment"
          onChange={(event) => {
            const next = event.target.files?.[0] ?? null;
            setFile(next);
            setError(
              next && isProofTooLarge(next.size) ? "Image must be 4MB or smaller." : "",
            );
          }}
          required
        />
        <span className="text-xs text-muted-foreground">
          PNG or JPEG, up to {PROOF_MAX_BYTES / (1024 * 1024)}MB.
        </span>
      </label>
      {fileTooBig ? <p className="text-sm text-destructive">Image must be 4MB or smaller.</p> : null}
      {email && !emailOk ? <p className="text-sm text-destructive">Enter a valid email address.</p> : null}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <Button type="submit" className="h-14 w-full" disabled={!canSubmit}>
        {pending ? "Sending…" : "Request booking"}
      </Button>
    </form>
  );
}
