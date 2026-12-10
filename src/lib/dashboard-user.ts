import { headers } from "next/headers";
import { redirect } from "next/navigation";

export type DashboardUser = {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
};

export async function getDashboardUser(): Promise<DashboardUser> {
  const cookie = (await headers()).get("cookie");
  if (!cookie) redirect("/sign-in");

  const apiOrigin = new URL(
    process.env.DORPON_API_URL ?? "http://127.0.0.1:5000",
  ).origin;

  const tokenResponse = await fetch(`${apiOrigin}/api/auth/token`, {
    headers: { cookie },
    cache: "no-store",
  });

  if (tokenResponse.status === 401) redirect("/sign-in");
  if (!tokenResponse.ok) throw new Error("Could not check your session.");

  const { token } = (await tokenResponse.json()) as { token: string };
  const response = await fetch(`${apiOrigin}/api/account/me`, {
    headers: { cookie, Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (response.status === 401) redirect("/sign-in");
  if (response.status === 403) redirect("/sign-in?reason=blocked");
  if (!response.ok) throw new Error("Could not load your account.");

  const { user } = (await response.json()) as { user: DashboardUser };
  return user;
}
