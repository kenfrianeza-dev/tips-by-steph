import { z } from "zod";

export function passwordSchema(minLength = 8) {
  return z
    .string()
    .min(minLength, { message: `Be at least ${minLength} characters long` })
    .regex(/[a-zA-Z]/, { message: "Contain at least one letter." })
    .regex(/[0-9]/, { message: "Contain at least one number." })
    .regex(/[^a-zA-Z0-9]/, {
      message: "Contain at least one special character.",
    })
    .trim();
}

/** Temporary password assigned when an admin creates a user without choosing one. */
export const DEFAULT_NEW_USER_PASSWORD = "ChangeMeImmediately1!";

export function defaultNewUserPassword(minLength = 8) {
  if (DEFAULT_NEW_USER_PASSWORD.length >= minLength) {
    return DEFAULT_NEW_USER_PASSWORD;
  }

  return DEFAULT_NEW_USER_PASSWORD + "A".repeat(minLength - DEFAULT_NEW_USER_PASSWORD.length);
}

export function signupFormSchema(minLength = 8) {
  return z.object({
    firstName: z
      .string()
      .min(2, { message: "First name must be at least 2 characters long." })
      .trim(),
    middleName: z
      .string()
      .trim()
      .optional(),
    lastName: z
      .string()
      .min(2, { message: "Last name must be at least 2 characters long." })
      .trim(),
    suffixName: z
      .string()
      .trim()
      .optional(),
    email: z.string().email({ message: "Please enter a valid email." }).trim(),
    phoneNumber: z
      .string()
      .min(11, { message: "Phone number must be at least 11 characters." })
      .trim(),
    password: passwordSchema(minLength),
  });
}

export const SignupFormSchema = signupFormSchema();

export const LoginFormSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(1, { message: "Password field must not be empty." }),
});

export type FormState =
  | {
      errors?: {
        firstName?: string[];
        middleName?: string[];
        lastName?: string[];
        suffixName?: string[];
        email?: string[];
        phoneNumber?: string[];
        password?: string[];
      };
      message?: string;
    }
  | undefined;
