import { notFound } from "next/navigation";
import { authenticatedApiFetch } from "./dashboard-user";

export type Appointment = {
  id: string;
  serviceId: string;
  customerId: string;
  serviceName: string;
  serviceCategory: string;
  serviceImage: string;
  servicePrice: number;
  customerName: string;
  customerEmail: string;
  appointmentDate: string;
  timeSlot: string;
  message: string;
  status: "pending" | "confirmed" | "cancelled";
  paymentStatus: "unpaid" | "paid";
  createdAt: string;
};

export type Profile = {
  name: string;
  email: string;
  image: string;
  phone: string;
};

export type AppointmentSummary = {
  total: number;
  pending: number;
  confirmed: number;
  cancelled: number;
  customers?: number;
  activeServices?: number;
  paid?: number;
};

export async function dashboardData<T>(path: string, returnTo?: string): Promise<T> {
  const response = await authenticatedApiFetch(path, returnTo);

  if (response.status === 404) notFound();
  if (!response.ok) throw new Error("Could not load this page.");

  return (await response.json()) as T;
}

export function dashboardMutation(
  path: string,
  method: "POST" | "PATCH",
  body: Record<string, unknown>,
  returnTo?: string,
) {
  return authenticatedApiFetch(path, returnTo, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export async function dashboardError(response: Response, fallback: string) {
  const data = (await response.json().catch(() => null)) as { error?: string } | null;
  return data?.error ?? fallback;
}

const dayFormatter = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "Asia/Dhaka",
});

export function displayDate(value: string) {
  const date = new Date(value.length === 10 ? value + "T00:00:00+06:00" : value);
  return dayFormatter.format(date);
}

export function todayInDhaka() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Dhaka",
  }).formatToParts(new Date());

  return ["year", "month", "day"]
    .map((key) => parts.find((part) => part.type === key)?.value)
    .join("-");
}

export function isCalendarDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(value + "T00:00:00.000Z");

  return !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value;
}
