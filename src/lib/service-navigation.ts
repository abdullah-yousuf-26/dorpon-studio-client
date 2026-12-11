export function serviceReturnPath(value: unknown) {
  if (typeof value !== "string" || !/^\/services\/[a-f0-9]{24}$/i.test(value)) {
    return undefined;
  }

  return value;
}

export function authPath(
  page: "/sign-in" | "/sign-up",
  next?: string,
  reason?: string,
) {
  const search = new URLSearchParams();

  if (next) search.set("next", next);
  if (reason) search.set("reason", reason);

  const query = search.toString();
  return query ? page + "?" + query : page;
}
