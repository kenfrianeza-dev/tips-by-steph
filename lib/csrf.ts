export const CSRF_HEADER = "x-requested-with";
export const CSRF_VALUE = "XMLHttpRequest";

export function hasCsrfHeader(get: (name: string) => string | null) {
  return get(CSRF_HEADER) === CSRF_VALUE;
}

export function adminFetchHeaders(extra?: HeadersInit): HeadersInit {
  return {
    [CSRF_HEADER]: CSRF_VALUE,
    ...extra,
  };
}
