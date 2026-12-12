"use client";

import Image from "next/image";
import { useActionState } from "react";
import { saveProfile } from "@/app/dashboard/profile/actions";
import { AdminSubmit } from "@/components/admin/feedback";
import type { Profile } from "@/lib/dashboard";
import { FormError } from "./form-error";

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, submit] = useActionState(saveProfile, { error: "" });
  const field = "mt-1 block w-full rounded-xl border border-[#D9D2C2] bg-white p-2.5";

  return (
    <form action={submit} className="grid max-w-xl gap-4 rounded-2xl border border-[#D9D2C2] bg-white p-5">
      {profile.image.startsWith("https://") && (
        <Image
          src={profile.image}
          alt="Your profile"
          width={80}
          height={80}
          className="h-20 w-20 rounded-full object-cover"
          referrerPolicy="no-referrer"
          unoptimized
        />
      )}

      <p className="break-all text-sm text-[#4F6055]">{profile.email}</p>

      <label className="font-medium">
        Name
        <input
          name="name"
          required
          maxLength={100}
          className={field}
          defaultValue={state.values?.name ?? profile.name}
        />
      </label>

      <label className="font-medium">
        Phone (optional)
        <input
          name="phone"
          type="tel"
          maxLength={24}
          className={field}
          defaultValue={state.values?.phone ?? profile.phone}
        />
      </label>

      <label className="font-medium">
        Profile image URL (optional)
        <input
          name="image"
          type="url"
          maxLength={500}
          className={field}
          defaultValue={state.values?.image ?? profile.image}
        />
      </label>

      <FormError message={state.error} />
      <AdminSubmit>Save profile</AdminSubmit>
    </form>
  );
}