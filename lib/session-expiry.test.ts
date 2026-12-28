import { describe, expect, it } from "vitest";
import { isFullDocumentRequest, shouldRedirectToLogin } from "./session-expiry";

describe("session expiry redirects", () => {
  it("treats a browser navigation as a full document request", () => {
    expect(
      isFullDocumentRequest((name) => (name === "accept" ? "text/html,application/xhtml+xml" : null)),
    ).toBe(true);
  });

  it("treats an App Router refresh as an in-app request", () => {
    expect(isFullDocumentRequest((name) => (name === "rsc" ? "1" : "text/html"))).toBe(false);
    expect(
      isFullDocumentRequest((name) =>
        name === "next-router-state-tree" ? "%5B%22%22%5D" : "text/html",
      ),
    ).toBe(false);
  });

  it("sends a first visit with no session to login", () => {
    expect(
      shouldRedirectToLogin({
        isProtectedRoute: true,
        hasSession: false,
        isServerAction: false,
        isDocumentRequest: true,
      }),
    ).toBe(true);
  });

  it("keeps an expired in-app action on the admin portal so the dialog can show", () => {
    expect(
      shouldRedirectToLogin({
        isProtectedRoute: true,
        hasSession: false,
        isServerAction: false,
        isDocumentRequest: false,
      }),
    ).toBe(false);
    expect(
      shouldRedirectToLogin({
        isProtectedRoute: true,
        hasSession: false,
        isServerAction: true,
        isDocumentRequest: false,
      }),
    ).toBe(false);
  });
});
