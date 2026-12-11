"use server";

import { redirect } from "next/navigation";
import { adminFetch, adminId } from "@/lib/admin";

export async function changeCustomerAccess(form: FormData) {
  const destination = "/dashboard/admin/users?result=";
  const id = adminId(form.get("id"));
  const action = form.get("operation");

  if (!id || (action !== "block" && action !== "unblock")) {
    redirect(destination + "failed");
  }

  const response = await adminFetch("/users/" + id + "/block", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isBlocked: action === "block" }),
  });

  const success = action === "block" ? "blocked" : "unblocked";
  redirect(destination + (response.ok ? success : "failed"));
}
