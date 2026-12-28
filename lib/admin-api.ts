import { NextResponse } from "next/server";
import { refreshSession, verifySession } from "@/lib/auth";
import { hasCsrfHeader } from "@/lib/csrf";
import { ErrorCode, isAppError } from "@/lib/errors";

const ERROR_STATUS: Record<ErrorCode, number> = {
  [ErrorCode.UNAUTHORIZED]: 401,
  [ErrorCode.FORBIDDEN]: 403,
  [ErrorCode.NOT_FOUND]: 404,
  [ErrorCode.BAD_REQUEST]: 400,
  [ErrorCode.CONFLICT]: 409,
  [ErrorCode.PAYLOAD_TOO_LARGE]: 413,
  [ErrorCode.TOO_MANY_REQUESTS]: 429,
  [ErrorCode.UNAVAILABLE]: 503,
  [ErrorCode.INTERNAL_ERROR]: 500,
};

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

export function unauthorizedResponse() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export function appErrorResponse(error: unknown) {
  if (!isAppError(error)) return null;
  return NextResponse.json(
    { error: error.message },
    { status: ERROR_STATUS[error.code] ?? 500 },
  );
}
