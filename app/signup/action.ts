"use server";

import { FormState } from "@/lib/definitions";

export async function signup(_state: FormState, _formData: FormData) {
  return {
    message: "Registration is disabled.",
  };
}
