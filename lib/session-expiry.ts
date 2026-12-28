export const SESSION_CHECK_PATH = "/api/admin/session";
export const SIGNING_OUT_COOKIE = "signing_out";

export function isFullDocumentRequest(getHeader: (name: string) => string | null) {
  if (getHeader("rsc") === "1") return false;
  if (getHeader("next-router-state-tree")) return false;
  return (getHeader("accept") ?? "").includes("text/html");
}

export function shouldRedirectToLogin(opts: {
  isProtectedRoute: boolean;
  hasSession: boolean;
  isServerAction: boolean;
  isDocumentRequest: boolean;
}) {
  return (
    opts.isProtectedRoute &&
    !opts.hasSession &&
    !opts.isServerAction &&
    opts.isDocumentRequest
  );
}
