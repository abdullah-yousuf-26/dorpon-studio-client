"use server";

import { redirect } from "next/navigation";
import { adminFetch, adminId } from "@/lib/admin";

export async function changeService(form: FormData) {
  const destination = "/dashboard/admin/services?result=";
  const id = adminId(form.get("id"));
  const action = form.get("operation");

  if (!id) redirect(destination + "failed");

  const path = "/services/" + id;

  if (action === "delete") {
    const response = await adminFetch(path, { method: "DELETE" });
    redirect(destination + (response.ok ? "deleted" : "failed"));
  }

  if (action !== "active" && action !== "inactive") {
    redirect(destination + "failed");
  }

  const response = await adminFetch(path + "/status", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: action }),
  });

  const success = action === "active" ? "activated" : "deactivated";
  redirect(destination + (response.ok ? success : "failed"));
}
