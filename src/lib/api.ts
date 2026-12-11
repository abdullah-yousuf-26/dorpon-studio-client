export function apiFetch(
  path: string,
  headers?: HeadersInit,
  options: Pick<RequestInit, "method" | "body"> = {},
) {
  const origin = new URL(
    process.env.DORPON_API_URL ?? "http://127.0.0.1:5000",
  ).origin;

  return fetch(new URL(path, origin), {
    ...options,
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(options.method ? 20_000 : 10_000),
  });
}
