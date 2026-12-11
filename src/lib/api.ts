export function apiFetch(path: string, headers?: HeadersInit) {
  const origin = new URL(
    process.env.DORPON_API_URL ?? "http://127.0.0.1:5000",
  ).origin;

  return fetch(new URL(path, origin), {
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
}
