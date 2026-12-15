"use server";

import { redirect } from "next/navigation";

import { dashboardError } from "@/lib/dashboard";

import {
  authenticatedApiFetch,
} from "@/lib/dashboard-user";

type EditableProfile = {
  name: string;
  phone: string;
};

export type ProfileState = {
  error: string;
  values?: EditableProfile;
};

export async function saveProfile(
  _previous: ProfileState,
  form: FormData
): Promise<ProfileState> {
  const values = {
    name: String(form.get("name") ?? "").trim(),

    phone: String(form.get("phone") ?? "").trim(),
  };

  const imageAction = String(
    form.get("imageAction") ?? "keep"
  );

  const image = form.get("image");

  if (
    !["keep", "replace", "remove"].includes(
      imageAction
    )
  ) {
    return {
      error: "Invalid image operation.",
      values,
    };
  }

  if (imageAction === "replace") {
    if (
      !(image instanceof File) ||
      image.size === 0
    ) {
      return {
        error: "Please select a profile photo.",
        values,
      };
    }

    if (image.size > 2 * 1024 * 1024) {
      return {
        error: "Choose a photo no larger than 2 MB.",
        values,
      };
    }
  }

  /* Prepare multipart request */

  const payload = new FormData();

  payload.set("name", values.name);
  payload.set("phone", values.phone);
  payload.set("imageAction", imageAction);

  if (
    imageAction === "replace" &&
    image instanceof File
  ) {
    payload.set("image", image, image.name);
  }

  const response = await authenticatedApiFetch(
    "/api/profile",
    undefined,
    {
      method: "PATCH",
      body: payload,
    }
  );

  if (!response.ok) {
    return {
      error: await dashboardError(
        response,
        "Could not update the profile."
      ),
      values,
    };
  }

  redirect(
    "/dashboard/profile?result=profileSaved"
  );
}
