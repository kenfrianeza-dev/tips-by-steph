"use client";

import { useEffect, useState } from "react";
import { Button } from "@/app/_components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/_components/ui/dialog";
import { SESSION_CHECK_PATH } from "@/lib/session-expiry";

let signingOut = false;

export function markSigningOut() {
  signingOut = true;
}

function requestUrl(input: RequestInfo | URL) {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.href;
  return input.url;
}

function requestMethod(input: RequestInfo | URL, init?: RequestInit) {
  if (init?.method) return init.method.toUpperCase();
  if (typeof input !== "string" && !(input instanceof URL)) {
    return input.method.toUpperCase();
  }
  return "GET";
}

function isSameOrigin(url: string) {
  if (url.startsWith("/")) return true;
  try {
    return new URL(url, window.location.origin).origin === window.location.origin;
  } catch {
    return false;
  }
}

function isSessionCheck(url: string) {
  try {
    return new URL(url, window.location.origin).pathname === SESSION_CHECK_PATH;
  } catch {
    return url.includes(SESSION_CHECK_PATH);
  }
}

export function SessionExpiryGuard({
  initiallyExpired = false,
}: {
  initiallyExpired?: boolean;
}) {
  const [expired, setExpired] = useState(initiallyExpired && !signingOut);

  useEffect(() => {
    if (initiallyExpired) return;

    signingOut = false;

    let cancelled = false;
    const originalFetch = window.fetch.bind(window);

    async function checkSession() {
      try {
        const response = await originalFetch(SESSION_CHECK_PATH, { cache: "no-store" });
        if (!cancelled && !signingOut && response.status === 401) setExpired(true);
      } catch {
        // Network errors are not treated as expiry.
      }
    }

    window.fetch = async (input, init) => {
      const response = await originalFetch(input, init);
      const url = requestUrl(input);
      if (!isSameOrigin(url) || isSessionCheck(url)) return response;

      if (response.status === 401) {
        if (!signingOut) setExpired(true);
        return response;
      }

      if (requestMethod(input, init) !== "GET") {
        void checkSession();
      }

      return response;
    };

    function onVisible() {
      if (document.visibilityState === "visible") void checkSession();
    }

    window.addEventListener("focus", checkSession);
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelled = true;
      window.fetch = originalFetch;
      window.removeEventListener("focus", checkSession);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [initiallyExpired]);

  function goToLogin() {
    const redirect = encodeURIComponent(window.location.pathname);
    window.location.href = `/login?redirect=${redirect}`;
  }

  return (
    <Dialog open={expired && !signingOut} onOpenChange={() => undefined}>
      <DialogContent
        showCloseButton={false}
        onPointerDownOutside={(event) => event.preventDefault()}
        onEscapeKeyDown={(event) => event.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>Session expired</DialogTitle>
          <DialogDescription>
            Your session has ended. Sign in again to keep using the admin portal.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button type="button" onClick={goToLogin}>
            Sign in
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
