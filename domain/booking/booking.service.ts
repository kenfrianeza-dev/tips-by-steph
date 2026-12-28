import { AppError, ErrorCode } from "@/lib/errors";
import {
  clientIpFrom,
  formatSlotDate,
  formatSlotTime,
  isAllowedService,
  isOverBookingLimit,
  isProofTooLarge,
  isValidEmail,
  isValidName,
  isValidPhone,
  proofKind,
  slotDateKey,
} from "@/lib/booking-rules";
import { getAppSettings } from "@/lib/app-settings";
import {
  dayAvailability,
  slotState,
  type PublicDay,
  type SlotOccupancy,
} from "@/lib/availability";
import { removeProof, uploadProof } from "@/lib/proof-storage";
import { BookingPolicy } from "@/domain/booking/booking.policy";
import { BookingRepo } from "@/domain/booking/booking.repo";

const FORM_OVERHEAD = 64 * 1024;

export const BookingService = {
  async getPublicAvailability() {
    const start = new Date();
    start.setUTCHours(0, 0, 0, 0);
    const slots = await BookingRepo.listUpcomingSlots(start);

    const grouped = new Map<string, { day: PublicDay; occupancy: SlotOccupancy[] }>();
    for (const slot of slots) {
      const dateKey = slotDateKey(slot.date);
      const pending = slot.reservations.length;
      const occupancy = {
        booked: slot.booked,
        pending,
        capacity: slot.capacity,
      };
      const state = slotState(occupancy);
      const current = grouped.get(dateKey) ?? {
        day: { dateKey, state: "closed" as const, slots: [] },
        occupancy: [],
      };
      current.occupancy.push(occupancy);
      current.day.slots.push({
        id: slot.id,
        dateKey,
        time: slot.time,
        open: Math.max(slot.capacity - slot.booked - pending, 0),
        state,
      });
      grouped.set(dateKey, current);
    }

    return [...grouped.values()].map(({ day, occupancy }) => ({
      ...day,
      state: dayAvailability(occupancy),
    }));
  },

  async getBookableSlot(slotId: string) {
    if (!BookingPolicy.publicSlot(slotId)) throw AppError.notFound("That time slot was not found.");
    const slot = await BookingRepo.findSlotWithPending(slotId);
    if (!slot) throw AppError.notFound("That time slot was not found.");

    const pending = slot.reservations.length;
    return {
      id: slot.id,
      slotLabel: `${formatSlotDate(slot.date)} at ${formatSlotTime(slot.time)}`,
      full: !BookingPolicy.slotOpen(slot.booked, pending, slot.capacity),
      held: pending > 0 && slot.booked < slot.capacity,
    };
  },

  async getPublicStatus(ref: string) {
    if (!BookingPolicy.publicStatus(ref)) throw AppError.notFound("Reservation not found");
    const reservation = await BookingRepo.findPublicStatus(ref);
    if (!reservation) throw AppError.notFound("Reservation not found");
    return {
      status: reservation.status,
      service: reservation.service,
      customerName: reservation.customer.name,
      scheduleLabel: `${formatSlotDate(reservation.slot.date)} at ${formatSlotTime(reservation.slot.time)}`,
    };
  },

  async createGuestBooking(req: Request) {
    const settings = await getAppSettings();
    if (settings.maintenanceMode) {
      throw AppError.unavailable(settings.maintenanceMessage);
    }

    if (process.env.NODE_ENV === "production") {
      const ip = clientIpFrom((name) => req.headers.get(name));
      const recent = await BookingRepo.countRecentAttempts(ip);
      await BookingRepo.recordAttempt(ip);
      if (isOverBookingLimit(recent, settings.bookingLimit)) {
        throw AppError.tooManyRequests("Too many booking attempts. Try again later.");
      }
    }

    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > settings.proofMaxBytes + FORM_OVERHEAD) {
      throw AppError.payloadTooLarge(`Image must be ${settings.proofMaxMb}MB or smaller.`);
    }

    const form = await req.formData();
    const name = String(form.get("name") || "");
    const phone = String(form.get("phone") || "");
    const email = String(form.get("email") || "");
    const service = String(form.get("service") || "");
    const slotId = String(form.get("slotId") || "");
    const proof = form.get("proof");

    if (!isValidName(name)) throw AppError.badRequest("Enter a name up to 100 characters.");
    if (!isValidPhone(phone)) throw AppError.badRequest("Enter a mobile number like 09XXXXXXXXX.");
    if (!isValidEmail(email)) throw AppError.badRequest("Enter a valid email address.");
    if (!isAllowedService(service, settings.services)) throw AppError.badRequest("Choose a service.");
    if (!BookingPolicy.publicSlot(slotId)) throw AppError.notFound("That time slot was not found.");

    const proofRequired = process.env.NODE_ENV === "production";
    const hasProof = proof instanceof File && proof.size > 0;
    if (proofRequired && !hasProof) {
      throw AppError.badRequest("Upload a PNG or JPEG payment screenshot.");
    }

    const slot = await BookingRepo.findSlot(slotId);
    if (!slot) throw AppError.notFound("That time slot was not found.");

    let path = "dev-skip";
    let uploaded = false;
    if (hasProof) {
      if (isProofTooLarge(proof.size, settings.proofMaxBytes)) {
        throw AppError.payloadTooLarge(`Image must be ${settings.proofMaxMb}MB or smaller.`);
      }

      const bytes = new Uint8Array(await proof.arrayBuffer());
      if (isProofTooLarge(bytes.byteLength, settings.proofMaxBytes)) {
        throw AppError.payloadTooLarge(`Image must be ${settings.proofMaxMb}MB or smaller.`);
      }
      const kind = proofKind(bytes);
      if (!kind) {
        throw AppError.badRequest("Upload a PNG or JPEG payment screenshot.");
      }

      path = `${crypto.randomUUID()}.${kind === "png" ? "png" : "jpg"}`;
      const stored = await uploadProof(path, bytes, kind === "png" ? "image/png" : "image/jpeg");
      if ("error" in stored) {
        throw AppError.unavailable(stored.error);
      }
      uploaded = true;
    }

    try {
      const result = await BookingRepo.createGuestBooking({
        slotId,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        service,
        proofUrl: path,
      });

      if ("error" in result) {
        if (uploaded) await removeProof(path);
        if (result.error === "missing") {
          throw AppError.notFound("That time slot was not found.");
        }
        throw AppError.conflict("That time is already full.");
      }

      return result;
    } catch (error) {
      if (uploaded) await removeProof(path);
      if (error instanceof AppError) throw error;
      throw new AppError(ErrorCode.INTERNAL_ERROR, "Could not save the booking.");
    }
  },
};
