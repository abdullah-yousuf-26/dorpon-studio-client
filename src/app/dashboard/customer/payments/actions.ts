"use server";

import { redirect } from "next/navigation";
import { adminId } from "@/lib/admin";
import { dashboardMutation } from "@/lib/dashboard";
import { getDashboardUser } from "@/lib/dashboard-user";

export async function startAppointmentCheckout(form: FormData) {
  const user = await getDashboardUser();
  if (user.role !== "customer") redirect("/dashboard/admin");

  const appointments = "/dashboard/customer/appointments";
  const id = adminId(form.get("id"));

  if (!id) redirect(appointments + "?result=checkoutFailed");

  const response = await dashboardMutation("/api/payments/" + id + "/checkout", "POST", {});
  if (response.status === 409) redirect(appointments + "?result=checkoutChanged");
  if (!response.ok) redirect(appointments + "?result=checkoutFailed");

  const { url } = (await response.json()) as { url?: string };

  if (typeof url !== "string" || !URL.canParse(url)) {
    redirect(appointments + "?result=checkoutFailed");
  }

  const checkout = new URL(url);

  if (checkout.origin !== "https://checkout.stripe.com" || checkout.username || checkout.password) {
    redirect(appointments + "?result=checkoutFailed");
  }

  redirect(checkout.href);
}
