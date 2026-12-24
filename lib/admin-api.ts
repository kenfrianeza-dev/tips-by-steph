import { NextResponse } from "next/server";
import { refreshSession, verifySession } from "@/lib/auth";
import { hasCsrfHeader } from "@/lib/csrf";

export async function requireAdmin() {
  const session = (await verifySession()) ?? (await refreshSession());
  if (!session?.userId) return null;
  return session;
}

export function csrfRejection(req: Request) {
  if (!hasCsrfHeader((name) => req.headers.get(name))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}
