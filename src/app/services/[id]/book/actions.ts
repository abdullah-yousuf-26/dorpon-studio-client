"use server";

import { redirect } from "next/navigation";
import { dashboardError, dashboardMutation } from "@/lib/dashboard";
import { serviceReturnPath } from "@/lib/service-navigation";

export type BookingState = {
  error: string;
  message?: string;
  timeSlot?: string;
};

export async function requestAppointment(
  _previous: BookingState,
  form: FormData,
): Promise<BookingState> {
  const serviceId = form.get("serviceId");
  const path = serviceReturnPath("/services/" + serviceId);
  const message = String(form.get("message") ?? "");
  const timeSlot = String(form.get("timeSlot") ?? "");

  if (!path) return { error: "This service is unavailable.", message, timeSlot };

  const response = await dashboardMutation(
    "/api/appointments",
    "POST",
    { serviceId, appointmentDate: form.get("appointmentDate"), timeSlot, message },
    path,
  );

  if (!response.ok) {
    return {
      error: await dashboardError(response, "Could not request the appointment."),
      message,
      timeSlot,
    };
  }

  redirect("/dashboard/customer/appointments?result=requested");
}
