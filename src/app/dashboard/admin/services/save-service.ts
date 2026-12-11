"use server";

import { redirect } from "next/navigation";
import { adminFetch, adminId } from "@/lib/admin";

const fieldNames = [
  "serviceName",
  "category",
  "description",
  "price",
  "duration",
  "status",
] as const;

type FieldName = (typeof fieldNames)[number];

export type ServiceFormState = {
  error: string;
  values?: Partial<Record<FieldName, string>>;
};

export async function saveService(
  _previous: ServiceFormState,
  form: FormData,
): Promise<ServiceFormState> {
  const idInput = form.get("id");
  const id = adminId(idInput);
  const body = new FormData();
  const values: Partial<Record<FieldName, string>> = {};

  for (const name of fieldNames) {
    const value = form.get(name);

    if (typeof value === "string") {
      values[name] = value;
      body.set(name, value);
    }
  }

  if (idInput && !id) {
    return { error: "This service could not be identified.", values };
  }

  const image = form.get("image");

  if (image instanceof File && image.size > 0) {
    if (image.size > 2 * 1024 * 1024) {
      return { error: "Choose a photo no larger than 2 MB.", values };
    }

    body.set("image", image);
  }

  const response = await adminFetch(id ? "/services/" + id : "/services", {
    method: id ? "PUT" : "POST",
    body,
  });

  if (!response.ok) {
    const result = (await response.json().catch(() => null)) as { error?: string } | null;

    return {
      error: result?.error ?? "Could not save the service. Please try again.",
      values,
    };
  }

  redirect("/dashboard/admin/services?result=saved");
}
