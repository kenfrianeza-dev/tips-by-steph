"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { CalendarClock } from "lucide-react";
import { toast } from "sonner";
import { Alert, AlertDescription, AlertTitle } from "@/app/_components/ui/alert";
import { Badge } from "@/app/_components/ui/badge";
import { Button } from "@/app/_components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
  FieldLegend,
} from "@/app/_components/ui/field";
import { Input } from "@/app/_components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import { Spinner } from "@/app/_components/ui/spinner";
import {
  isProofTooLarge,
  isValidEmail,
  isValidName,
  isValidPhone,
} from "@/lib/booking-rules";
import { ProofDropzone } from "./proof-dropzone";

export function BookingForm({
  slotId,
  slotLabel,
  services,
  proofMaxMb,
  paymentInstructions,
  paymentAccountName,
  paymentAccountNumber,
}: {
  slotId: string;
  slotLabel: string;
  services: string[];
  proofMaxMb: number;
  paymentInstructions: string;
  paymentAccountName: string;
  paymentAccountNumber: string;
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(services[0] ?? "");
  const proofMaxBytes = proofMaxMb * 1024 * 1024;
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const book = useMutation({
    mutationFn: async (body: FormData) => {
      const response = await fetch("/api/book", { method: "POST", body });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "Could not save the booking.");
      }
      return data as { reservationId: string; customerId: string };
    },
    onSuccess: (data) => {
      router.push(
        `/book/${slotId}/confirmation?ref=${data.reservationId}&customer=${data.customerId}`,
      );
    },
    onError: (err) => {
      const message = err.message || "Could not save the booking.";
      setError(message);
      toast.error(message);
    },
  });
  const pending = book.isPending;

  const proofRequired = process.env.NODE_ENV === "production";
  const fileTooBig = file ? isProofTooLarge(file.size, proofMaxBytes) : false;
  const fileTypeOk =
    !file || file.type === "image/png" || file.type === "image/jpeg" || file.type === "";
  const nameOk = !name || isValidName(name);
  const phoneOk = !phone || isValidPhone(phone);
  const emailOk = isValidEmail(email);
  const canSubmit =
    isValidName(name) &&
    isValidPhone(phone) &&
    emailOk &&
    (!proofRequired || Boolean(file)) &&
    !fileTooBig &&
    fileTypeOk &&
    !pending;

  function onFile(next: File | null) {
    setFile(next);
    if (!next) {
      setError("");
      return;
    }
    if (isProofTooLarge(next.size, proofMaxBytes)) {
      setError(`Image must be ${proofMaxMb}MB or smaller.`);
      return;
    }
    if (next.type && next.type !== "image/png" && next.type !== "image/jpeg") {
      setError("Upload a PNG or JPEG payment screenshot.");
      return;
    }
    setError("");
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if ((proofRequired && !file) || fileTooBig || !fileTypeOk || !canSubmit) return;
    setError("");

    const body = new FormData();
    body.set("name", name.trim());
    body.set("phone", phone.trim());
    body.set("email", email.trim());
    body.set("service", service);
    body.set("slotId", slotId);
    if (file) body.set("proof", file);

    book.mutate(body);
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <Card className="rounded-2xl border-border shadow-[0_18px_50px_-24px_rgba(51,11,11,0.28)]">
        <CardHeader className="gap-1 space-y-0 p-4 pb-2 sm:px-6 sm:pt-5 sm:pb-2">
          <Badge variant="secondary" className="w-fit gap-1.5 mx-auto px-2.5 py-1 text-sm font-medium normal-case tracking-normal">
            <CalendarClock />
            {slotLabel}
          </Badge>
          <CardTitle className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            Your details
          </CardTitle>
          <CardDescription className="text-sm leading-5">
            Tell us who the appointment is for, then upload your cashless payment screenshot.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 p-4 pt-0 sm:px-6 sm:pb-4 sm:pt-0">
          <FieldSet className="gap-2">
            <FieldLegend className="mb-1">Client details</FieldLegend>
            <FieldGroup className="gap-2.5">
              <Field className="gap-1.5" data-invalid={!nameOk || undefined}>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input
                  id="name"
                  name="name"
                  maxLength={100}
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  aria-invalid={!nameOk}
                  className="h-11"
                />
                {!nameOk ? <FieldError>Enter a name up to 100 characters.</FieldError> : null}
              </Field>
              <Field className="gap-1.5" data-invalid={!phoneOk || undefined}>
                <FieldLabel htmlFor="phone">Mobile number</FieldLabel>
                <Input
                  id="phone"
                  name="phone"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={11}
                  placeholder="09XXXXXXXXX"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  required
                  aria-invalid={!phoneOk}
                  className="h-11"
                />
                {!phoneOk ? (
                  <FieldError>Enter a mobile number like 09XXXXXXXXX.</FieldError>
                ) : (
                  <FieldDescription>Use the number we can text about this visit.</FieldDescription>
                )}
              </Field>
              <Field className="gap-1.5" data-invalid={(email && !emailOk) || undefined}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  maxLength={254}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  aria-invalid={Boolean(email) && !emailOk}
                  className="h-11"
                />
                {email && !emailOk ? <FieldError>Enter a valid email address.</FieldError> : null}
              </Field>
              <Field className="gap-1.5">
                <FieldLabel htmlFor="service">Service</FieldLabel>
                <Select value={service} onValueChange={setService}>
                  <SelectTrigger id="service" className="h-11! w-full">
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent className="shop-theme" position="popper">
                    <SelectGroup>
                      {services.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          </FieldSet>

          <FieldSeparator className="my-1">Down Payment</FieldSeparator>

          <FieldSet className="gap-2">
            <FieldLegend className="mb-1">Cashless payment</FieldLegend>
            <FieldDescription>
              {paymentInstructions}
              {paymentAccountName || paymentAccountNumber
                ? ` ${[paymentAccountName, paymentAccountNumber].filter(Boolean).join(" · ")}`
                : ""}
            </FieldDescription>
            <Field className="gap-1.5" data-invalid={fileTooBig || !fileTypeOk || undefined}>
              <FieldLabel htmlFor="proof">
                Screenshot of the receipt{proofRequired ? "" : " (optional for testing)"}
              </FieldLabel>
              <ProofDropzone
                file={file}
                onFile={onFile}
                required={proofRequired}
                invalid={fileTooBig || !fileTypeOk}
              />
              <FieldDescription>
                {proofRequired
                  ? `PNG or JPEG, up to ${proofMaxMb}MB.`
                  : "Optional while testing. An attached PNG or JPEG is saved so admin can review it."}
              </FieldDescription>
              {fileTooBig ? <FieldError>{`Image must be ${proofMaxMb}MB or smaller.`}</FieldError> : null}
              {!fileTypeOk ? (
                <FieldError>Upload a PNG or JPEG payment screenshot.</FieldError>
              ) : null}
            </Field>
          </FieldSet>

          {error ? (
            <Alert variant="destructive">
              <AlertTitle>Could not send this request</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
        </CardContent>
        <CardFooter className="flex flex-col gap-2 p-4 pt-0 sm:flex-row sm:px-6 sm:pb-5 sm:pt-0">
          <Button asChild variant="outline" className="h-11 w-full sm:w-auto">
            <Link href="/">Back</Link>
          </Button>
          <Button type="submit" className="h-11 w-full flex-1 text-base" disabled={!canSubmit}>
            {pending ? (
              <>
                <Spinner data-icon="inline-start" />
                Sending…
              </>
            ) : (
              "Request booking"
            )}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
