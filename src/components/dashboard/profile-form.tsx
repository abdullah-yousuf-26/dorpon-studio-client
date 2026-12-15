"use client";

import Image from "next/image";

import {
  useActionState,
  useState,
} from "react";

import {
  saveProfile,
  type ProfileState,
} from "@/app/dashboard/profile/actions";

import type { Profile } from "@/lib/dashboard";

import { AdminSubmit } from "@/components/admin/feedback";

import {
  ImageUpload,
  type ImageSelection,
} from "@/components/image-upload";

import { FormError } from "./form-error";

import {
  DashboardAvatar,
  DashboardIcon,
  dashboardField,
  primaryAction,
} from "./dashboard-ui";

export function ProfileForm({
  profile,
}: {
  profile: Profile;
}) {
  const [photo, setPhoto] =
    useState<ImageSelection>({
      file: null,
      remove: false,
    });

  const [state, submit, pending] =
    useActionState(
      async (
        previous: ProfileState,
        form: FormData
      ) => {
        const selectedPhoto = photo;

        if (selectedPhoto.file) {
          form.set(
            "image",
            selectedPhoto.file
          );

          form.set(
            "imageAction",
            "replace"
          );
        } else {
          form.set(
            "imageAction",
            selectedPhoto.remove
              ? "remove"
              : "keep"
          );
        }

        setPhoto({
          file: null,
          remove: false,
        });

        const result = await saveProfile(
          previous,
          form
        );

        if (result.error) {
          setPhoto(selectedPhoto);
        }

        return result;
      },
      { error: "" }
    );

  return (
    <form
      action={submit}
      className="max-w-3xl overflow-hidden rounded-3xl border border-[#005C47]/10 bg-[#FFFDF8] shadow-sm"
    >
      {/* Profile header */}

      <div className="flex flex-wrap items-center gap-5 bg-linear-to-br from-[#005C47] to-[#092C21] p-6 text-white sm:p-8">

        {profile.image.startsWith("https://") ? (
          <Image
            src={profile.image}
            alt="Your profile"
            width={88}
            height={88}
            className="size-[88px] rounded-full border-4 border-white/25 object-cover"
            referrerPolicy="no-referrer"
            unoptimized
          />
        ) : (
          <DashboardAvatar name={profile.name} />
        )}

        <div className="min-w-0 flex-1">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#E0F354]">
            Account information
          </p>

          <h2
            className="wrap-anywhere text-3xl"
            style={{
              fontFamily: "var(--display)",
            }}
          >
            {profile.name}
          </h2>

          <p className="mt-2 wrap-anywhere text-sm text-white/80">
            {profile.email}
          </p>
        </div>
      </div>

      {/* Profile fields */}

      <div className="grid gap-6 p-5 sm:p-8">

        <div>
          <h3 className="text-xl font-semibold">
            Personal information
          </h3>

          <p className="mt-1 text-sm text-[#4F6055]">
            Keep your account details up to date.
          </p>
        </div>

        {/* Name */}

        <label className="block text-sm font-semibold">
          <span className="flex items-center gap-2">
            <span className="text-[#005C47]">
              <DashboardIcon
                name="user"
                size={19}
              />
            </span>

            Full name
          </span>

          <input
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            className={dashboardField}
            placeholder="Enter your full name"
            defaultValue={
              state.values?.name ?? profile.name
            }
          />
        </label>

        {/* Email — read only */}

        <div>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <span className="text-[#005C47]">
              <DashboardIcon
                name="mail"
                size={19}
              />
            </span>

            Email address
          </p>

          <p className="mt-2 wrap-anywhere rounded-xl border border-[#005C47]/10 bg-[#F8F2E6] px-4 py-3 text-sm text-[#4F6055]">
            {profile.email}
          </p>

          <p className="mt-2 text-xs text-[#4F6055]">
            Your registered email cannot be changed
            here.
          </p>
        </div>

        {/* Phone */}

        <label className="block text-sm font-semibold">
          <span className="flex items-center gap-2">
            <span className="text-[#005C47]">
              <DashboardIcon
                name="phone"
                size={19}
              />
            </span>

            Phone (optional)
          </span>

          <input
            name="phone"
            type="tel"
            maxLength={24}
            autoComplete="tel"
            placeholder="Enter your phone number"
            className={dashboardField}
            defaultValue={
              state.values?.phone ?? profile.phone
            }
          />
        </label>

        {/* Direct photo upload */}

        <ImageUpload
          existingImage={profile.image}
          selection={photo}
          onChange={setPhoto}
          disabled={pending}
        />

        {pending && (
          <p
            role="status"
            className="rounded-xl bg-[#E3F1E8] px-4 py-3 text-sm text-[#005C47]"
          >
            Saving your profile. Please wait...
          </p>
        )}

        <FormError message={state.error} />

        <div className="flex justify-end border-t border-[#005C47]/10 pt-5">
          <AdminSubmit
            className={`${primaryAction} w-full sm:w-auto`}
          >
            <DashboardIcon
              name="check"
              size={19}
            />

            Save profile
          </AdminSubmit>
        </div>
      </div>
    </form>
  );
}
