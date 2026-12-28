"use server";

import { cookies, headers } from "next/headers";
import { deleteSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { LoginFormSchema, FormState } from "@/lib/definitions";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";
import { createSession } from "@/lib/auth";
import { attemptWindowStart, clientIpFrom, isOverLoginLimit } from "@/lib/booking-rules";
import { getAppSettings } from "@/lib/app-settings";
import { SIGNING_OUT_COOKIE } from "@/lib/session-expiry";

export async function login(state: FormState, formData: FormData) {
  const messageErrors: Record<string, string> = {
    invalid: "Invalid email or password.",
  };

  const validatedFields = LoginFormSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email, password } = validatedFields.data;
  if (process.env.NODE_ENV === "production") {
    const headerList = await headers();
    const ip = clientIpFrom((name) => headerList.get(name));
    const recent = await prisma.loginAttempt.count({
      where: { ip, createdAt: { gt: attemptWindowStart() } },
    });
    await prisma.loginAttempt.create({ data: { ip } });
    const settings = await getAppSettings();
    if (isOverLoginLimit(recent, settings.maxLoginAttempts)) {
      return { message: "Too many login attempts. Try again later." };
    }
  }

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return {
      message: messageErrors['invalid'],
    };
  }

  const passwordsMatch = await verifyPassword(password, user.passwordHash);

  if (!passwordsMatch) {
    return {
      message: messageErrors['invalid'],
    };
  }

  await createSession(user.id);

  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  (await cookies()).set(SIGNING_OUT_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 15,
  });
  redirect("/login");
}
