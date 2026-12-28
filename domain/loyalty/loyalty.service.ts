import { AppError } from "@/lib/errors";
import { LoyaltyPolicy } from "@/domain/loyalty/loyalty.policy";
import { LoyaltyRepo } from "@/domain/loyalty/loyalty.repo";
import { getAppSettings } from "@/lib/app-settings";

function requireCustomerId(customerId: string) {
  if (!LoyaltyPolicy.publicCard(customerId)) {
    throw AppError.notFound("Customer not found");
  }
}

export const LoyaltyService = {
  async getPublicPoints(customerId: string) {
    requireCustomerId(customerId);
    const customer = await LoyaltyRepo.findPublicPoints(customerId);
    if (!customer) throw AppError.notFound("Customer not found");
    return customer.loyaltyPoints;
  },

  async listCustomers(userPermissions: string[]) {
    if (!LoyaltyPolicy.viewLoyalty(userPermissions)) {
      throw AppError.forbidden("You do not have permission to view loyalty cards.");
    }
    return LoyaltyRepo.listCustomers();
  },

  async getStaffCustomer(userPermissions: string[], customerId: string) {
    if (!LoyaltyPolicy.lookupCustomer(userPermissions)) {
      throw AppError.forbidden("You do not have permission to look up this loyalty card.");
    }
    requireCustomerId(customerId);
    const customer = await LoyaltyRepo.findStaffCustomer(customerId);
    if (!customer) throw AppError.notFound("Customer not found");
    return {
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      points: customer.loyaltyPoints,
      lastVisit: customer.stamps[0]?.createdAt.toISOString() ?? null,
    };
  },

  async stamp(userPermissions: string[], customerId: string) {
    if (!LoyaltyPolicy.updateScan(userPermissions)) {
      throw AppError.forbidden("You do not have permission to stamp loyalty cards.");
    }
    requireCustomerId(customerId);
    const result = await LoyaltyRepo.stamp(customerId);
    if ("error" in result && result.error === "missing") {
      throw AppError.notFound("Customer not found");
    }
    if ("error" in result && result.error === "cooldown") {
      throw AppError.tooManyRequests("Already stamped recently");
    }
    return result;
  },

  async undoStamp(userPermissions: string[], customerId: string) {
    if (!LoyaltyPolicy.updateScan(userPermissions)) {
      throw AppError.forbidden("You do not have permission to undo loyalty stamps.");
    }
    requireCustomerId(customerId);
    const result = await LoyaltyRepo.undoStamp(customerId);
    if ("error" in result && result.error === "missing") {
      throw AppError.notFound("Customer not found");
    }
    if ("error" in result && result.error === "expired") {
      throw AppError.conflict("That stamp can no longer be undone.");
    }
    return result;
  },

  async redeem(userPermissions: string[], userId: string, customerId: string) {
    if (!LoyaltyPolicy.updateScan(userPermissions)) {
      throw AppError.forbidden("You do not have permission to redeem loyalty rewards.");
    }
    requireCustomerId(customerId);
    const settings = await getAppSettings();
    const result = await LoyaltyRepo.redeem(customerId, userId, settings.loyaltyGoal);
    if ("error" in result && result.error === "missing") {
      throw AppError.notFound("Customer not found");
    }
    if ("error" in result && result.error === "short") {
      throw AppError.conflict("Not enough stamps to redeem.");
    }
    return result;
  },
};
