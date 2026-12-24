import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  attemptWindowStart,
  canHoldSlot,
  clientIpFrom,
  isAllowedService,
  isOverBookingLimit,
  isProofTooLarge,
  isUuid,
  isValidEmail,
  isValidName,
  isValidPhone,
  proofKind,
  PROOF_MAX_BYTES,
} from "@/lib/booking-rules";
import { removeProof, uploadProof } from "@/lib/proof-storage";

export const dynamic = "force-dynamic";

const FORM_OVERHEAD = 64 * 1024;

export async function POST(req: Request) {
  if (process.env.NODE_ENV === "production") {
    const ip = clientIpFrom((name) => req.headers.get(name));
    const since = attemptWindowStart();
    const recent = await prisma.bookingAttempt.count({
      where: { ip, createdAt: { gt: since } },
    });
    await prisma.bookingAttempt.create({ data: { ip } });
    if (isOverBookingLimit(recent)) {
      return NextResponse.json(
        { error: "Too many booking attempts. Try again later." },
        { status: 429 },
      );
    }
  }

  const contentLength = Number(req.headers.get("content-length") || "0");
  if (contentLength > PROOF_MAX_BYTES + FORM_OVERHEAD) {
    return NextResponse.json({ error: "Image must be 4MB or smaller." }, { status: 413 });
  }

  const form = await req.formData();
  const name = String(form.get("name") || "");
  const phone = String(form.get("phone") || "");
  const email = String(form.get("email") || "");
  const service = String(form.get("service") || "");
  const slotId = String(form.get("slotId") || "");
  const proof = form.get("proof");

  if (!isValidName(name)) {
    return NextResponse.json({ error: "Enter a name up to 100 characters." }, { status: 400 });
  }
  if (!isValidPhone(phone)) {
    return NextResponse.json({ error: "Enter a mobile number like 09XXXXXXXXX." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!isAllowedService(service)) {
    return NextResponse.json({ error: "Choose a service." }, { status: 400 });
  }
  if (!isUuid(slotId)) {
    return NextResponse.json({ error: "That time slot was not found." }, { status: 404 });
  }
  const proofRequired = process.env.NODE_ENV === "production";
  const hasProof = proof instanceof File && proof.size > 0;
  if (proofRequired && !hasProof) {
    return NextResponse.json({ error: "Upload a PNG or JPEG payment screenshot." }, { status: 400 });
  }

  const slot = await prisma.slot.findUnique({ where: { id: slotId } });
  if (!slot) {
    return NextResponse.json({ error: "That time slot was not found." }, { status: 404 });
  }

  let path = "dev-skip";
  let uploaded = false;
  if (hasProof) {
    if (isProofTooLarge(proof.size)) {
      return NextResponse.json({ error: "Image must be 4MB or smaller." }, { status: 413 });
    }

    const bytes = new Uint8Array(await proof.arrayBuffer());
    if (isProofTooLarge(bytes.byteLength)) {
      return NextResponse.json({ error: "Image must be 4MB or smaller." }, { status: 413 });
    }
    const kind = proofKind(bytes);
    if (!kind) {
      return NextResponse.json({ error: "Upload a PNG or JPEG payment screenshot." }, { status: 400 });
    }

    path = `${crypto.randomUUID()}.${kind === "png" ? "png" : "jpg"}`;
    const stored = await uploadProof(path, bytes, kind === "png" ? "image/png" : "image/jpeg");
    if ("error" in stored) {
      return NextResponse.json({ error: stored.error }, { status: 503 });
    }
    uploaded = true;
  }

  try {
    const result = await prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<Array<{ id: string; booked: number; capacity: number }>>`
        SELECT id, booked, capacity FROM "Slot" WHERE id::text = ${slotId} FOR UPDATE
      `;
      const locked = rows[0];
      if (!locked) return { error: "missing" as const };

      const pending = await tx.reservation.count({
        where: { slotId, status: "PENDING" },
      });
      if (!canHoldSlot(locked.booked, pending, locked.capacity)) {
        return { error: "full" as const };
      }

      const customer = await tx.customer.upsert({
        where: { phone: phone.trim() },
        create: {
          phone: phone.trim(),
          email: email.trim(),
          name: name.trim(),
          loyaltyPoints: 1,
          stamps: { create: {} },
        },
        update: { email: email.trim(), name: name.trim() },
      });
      const reservation = await tx.reservation.create({
        data: {
          customerId: customer.id,
          slotId,
          service,
          proofUrl: path,
        },
      });
      return { reservationId: reservation.id, customerId: customer.id };
    });

    if ("error" in result) {
      if (uploaded) await removeProof(path);
      if (result.error === "missing") {
        return NextResponse.json({ error: "That time slot was not found." }, { status: 404 });
      }
      return NextResponse.json({ error: "That time is already full." }, { status: 409 });
    }

    return NextResponse.json(result);
  } catch {
    if (uploaded) await removeProof(path);
    return NextResponse.json({ error: "Could not save the booking." }, { status: 500 });
  }
}
