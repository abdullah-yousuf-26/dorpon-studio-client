"use server";

import { redirect } from "next/navigation";
import { adminId } from "@/lib/admin";
import { dashboardMutation } from "@/lib/dashboard";
import { getDashboardUser } from "@/lib/dashboard-user";

export async function updateAppointmentStatus(form: FormData) {
  const user = await getDashboardUser();
  const destination = "/dashboard/" + user.role + "/appointments?result=";
  const id = adminId(form.get("id"));
  const status = form.get("status");

  if (!id || (status !== "cancelled" && status !== "confirmed")) {
    redirect(destination + "failed");
  }

  const response = await dashboardMutation(
    "/api/appointments/" + id + "/status",
    "PATCH",
    { status },
  );

  redirect(destination + (response.ok ? status : "failed"));
}
