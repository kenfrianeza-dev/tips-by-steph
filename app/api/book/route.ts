import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  attemptWindowStart,
  canBookSlot,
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
  if (!(proof instanceof File)) {
    return NextResponse.json({ error: "Upload a PNG or JPEG payment screenshot." }, { status: 400 });
  }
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

  const slot = await prisma.slot.findUnique({ where: { id: slotId } });
  if (!slot) {
    return NextResponse.json({ error: "That time slot was not found." }, { status: 404 });
  }
  if (!canBookSlot(slot.booked, slot.capacity)) {
    return NextResponse.json({ error: "That time is already full." }, { status: 409 });
  }

  const path = `${crypto.randomUUID()}.${kind === "png" ? "png" : "jpg"}`;
  const uploaded = await uploadProof(path, bytes, kind === "png" ? "image/png" : "image/jpeg");
  if ("error" in uploaded) {
    return NextResponse.json({ error: uploaded.error }, { status: 503 });
  }

  try {
    const customer = await prisma.customer.upsert({
      where: { phone: phone.trim() },
      create: { phone: phone.trim(), email: email.trim(), name: name.trim() },
      update: { email: email.trim(), name: name.trim() },
    });
    const reservation = await prisma.reservation.create({
      data: {
        customerId: customer.id,
        slotId,
        service,
        proofUrl: path,
      },
    });
    return NextResponse.json({ reservationId: reservation.id, customerId: customer.id });
  } catch {
    await removeProof(path);
    return NextResponse.json({ error: "Could not save the booking." }, { status: 500 });
  }
}
