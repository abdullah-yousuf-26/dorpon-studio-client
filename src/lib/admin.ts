import { notFound } from "next/navigation";
import { authenticatedApiFetch } from "./dashboard-user";
import type { SalonService } from "./catalog";

export type AdminService = SalonService & { status: "active" | "inactive" };

export type AdminCustomer = {
  id: string;
  name: string;
  email: string;
  isBlocked: boolean;
  emailVerified: boolean;
  createdAt: string | null;
};

export type AdminList<T> = {
  items: T[];
  total: number;
  page: number;
  totalPages: number;
};

export function adminFetch(
  path: string,
  options?: Pick<RequestInit, "method" | "body"> & { headers?: HeadersInit },
) {
  return authenticatedApiFetch("/api/admin" + path, undefined, options);
}

export async function adminData<T>(path: string): Promise<T> {
  const response = await adminFetch(path);

  if (response.status === 404) notFound();
  if (!response.ok) throw new Error("Could not load admin data.");

  return (await response.json()) as T;
}

export function adminId(value: unknown) {
  return typeof value === "string" && /^[a-f0-9]{24}$/i.test(value) ? value : null;
}
