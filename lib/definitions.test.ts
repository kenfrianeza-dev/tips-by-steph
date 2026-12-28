import { describe, expect, it } from "vitest";
import {
  DEFAULT_NEW_USER_PASSWORD,
  defaultNewUserPassword,
  passwordSchema,
} from "./definitions";

describe("passwordSchema", () => {
  it("rejects the old default password because it has no number", () => {
    const result = passwordSchema().safeParse("ChangeMeImmediately!");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe("Contain at least one number.");
    }
  });

  it("accepts the temporary password assigned to new users", () => {
    expect(passwordSchema().safeParse(DEFAULT_NEW_USER_PASSWORD).success).toBe(true);
  });
});

describe("defaultNewUserPassword", () => {
  it("meets the configured minimum length", () => {
    const password = defaultNewUserPassword(32);
    expect(password.length).toBeGreaterThanOrEqual(32);
    expect(passwordSchema(32).safeParse(password).success).toBe(true);
  });
});
