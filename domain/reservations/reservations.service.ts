import { AppError } from "@/lib/errors";
import { formatDateTime, formatSlotDate, formatSlotTime, isUuid } from "@/lib/booking-rules";
import { getAppSettings } from "@/lib/app-settings";
import { readLocalProof, signProofUrl } from "@/lib/proof-storage";
import { ReservationsPolicy } from "@/domain/reservations/reservations.policy";
import { ReservationsRepo } from "@/domain/reservations/reservations.repo";

export const ReservationsService = {
  async list(userPermissions: string[]) {
    if (!ReservationsPolicy.view(userPermissions)) {
      throw AppError.forbidden("You do not have permission to view reservations.");
    }

    const reservations = await ReservationsRepo.list();
    const settings = await getAppSettings();
    const proofs = await Promise.all(reservations.map((item) => signProofUrl(item.proofUrl)));

    return reservations.map((reservation, index) => ({
      id: reservation.id,
      status: reservation.status,
      service: reservation.service,
      customer: {
        id: reservation.customer.id,
        name: reservation.customer.name,
        phone: reservation.customer.phone,
        email: reservation.customer.email,
      },
      scheduleLabel: `Scheduled on ${formatSlotDate(reservation.slot.date)} at ${formatSlotTime(reservation.slot.time)}`,
      createdLabel: `Created booking at ${formatDateTime(reservation.createdAt, settings.timezone)}`,
      proofUrl: proofs[index] ?? null,
    }));
  },

  async updateStatus(
    userPermissions: string[],
    userId: string,
    id: string,
    next: unknown,
  ) {
    if (!ReservationsPolicy.update(userPermissions)) {
      throw AppError.forbidden("You do not have permission to review reservations.");
    }
    if (!isUuid(id)) throw AppError.notFound("Reservation not found");
    if (next !== "APPROVED" && next !== "DECLINED") {
      throw AppError.badRequest("Status must be APPROVED or DECLINED.");
    }

    const result = await ReservationsRepo.updateStatus(id, next, userId);
    if ("error" in result && result.error === "missing") {
      throw AppError.notFound("Reservation not found");
    }
    if ("error" in result && result.error === "closed") {
      throw AppError.conflict("This reservation was already reviewed.");
    }
    return result;
  },

  async readProof(userPermissions: string[], filename: string) {
    if (!ReservationsPolicy.view(userPermissions)) {
      throw AppError.forbidden("You do not have permission to view payment proofs.");
    }
    const proof = await readLocalProof(filename);
    if (!proof) throw AppError.notFound("Proof not found");
    return proof;
  },
};
