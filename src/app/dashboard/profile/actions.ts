"use server";

import { redirect } from "next/navigation";
import { dashboardError, dashboardMutation } from "@/lib/dashboard";

type EditableProfile = {
  name: string;
  phone: string;
  image: string;
};

export type ProfileState = {
  error: string;
  values?: EditableProfile;
};

export async function saveProfile(
  _previous: ProfileState,
  form: FormData,
): Promise<ProfileState> {
  const values = {
    name: String(form.get("name") ?? ""),
    phone: String(form.get("phone") ?? ""),
    image: String(form.get("image") ?? ""),
  };

  const response = await dashboardMutation("/api/profile", "PATCH", values);

  if (!response.ok) {
    return {
      error: await dashboardError(response, "Could not update the profile."),
      values,
    };
  }

  redirect("/dashboard/profile?result=profileSaved");
}
