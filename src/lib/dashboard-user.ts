import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { apiFetch } from "./api";
import { authPath, serviceReturnPath } from "./service-navigation";

export type DashboardUser = {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
};

export async function authenticatedApiFetch(
  path: string,
  returnTo?: string,
  options: Pick<RequestInit, "method" | "body"> & { headers?: HeadersInit } = {},
) {
  const next = serviceReturnPath(returnTo);
  const signIn = authPath("/sign-in", next);
  const cookie = (await headers()).get("cookie");

  if (!cookie) redirect(signIn);

  const tokenResponse = await apiFetch("/api/auth/token", { cookie });

  if (tokenResponse.status === 401) redirect(signIn);
  if (!tokenResponse.ok) throw new Error("Could not check your session.");

  const { token } = (await tokenResponse.json()) as { token: string };
  const { headers: extraHeaders, ...requestOptions } = options;
  const requestHeaders = new Headers(extraHeaders);

  requestHeaders.set("cookie", cookie);
  requestHeaders.set("Authorization", "Bearer " + token);

  const response = await apiFetch(path, requestHeaders, requestOptions);

  if (response.status === 401) redirect(signIn);

  if (response.status === 403) {
    if (path.startsWith("/api/admin/")) redirect("/dashboard");
    redirect(authPath("/sign-in", next, "blocked"));
  }

  return response;
}

export async function getDashboardUser(): Promise<DashboardUser> {
  const response = await authenticatedApiFetch("/api/account/me");

  if (!response.ok) throw new Error("Could not load your account.");

  const { user } = (await response.json()) as { user: DashboardUser };
  return user;
}
