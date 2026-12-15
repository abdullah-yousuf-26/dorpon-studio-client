"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";

import { saveService } from "@/app/dashboard/admin/services/save-service";
import { serviceImage } from "@/lib/catalog";
import type { AdminService } from "@/lib/admin";
import { AdminSubmit } from "./feedback";

/* Service categories */

const SERVICE_CATEGORIES: readonly string[] = [
  "Haircut & Styling",
  "Hair Coloring",
  "Hair Treatment",
  "Facial & Skincare",
  "Makeup",
  "Spa & Massage",
];

/* Shared Tailwind styles */

const fieldClass = `
  mt-2 block w-full min-h-12
  rounded-xl border border-[#005C47]/20
  bg-white px-4 py-3
  text-[#092C21]
  outline-none
  transition duration-300
  focus:border-[#005C47]
  focus:ring-2 focus:ring-[#005C47]/15
`;

export function ServiceForm({
  service,
}: {
  service?: AdminService;
}) {
  const [state, submit] = useActionState(
    saveService,
    { error: "" }
  );

  useEffect(() => {
    if (state.error) {
      toast.error(state.error);
    }
  }, [state]);

  const selectedCategory =
    state.values?.category ??
    service?.category ??
    "";

  return (
    <form
      action={submit}
      className="
        grid gap-5 rounded-2xl
        border border-[#005C47]/10
        bg-[#F8F2E6]
        p-5 shadow-sm sm:p-7
      "
    >
      {service && (
        <input
          type="hidden"
          name="id"
          value={service.id}
        />
      )}

      {/* Service name */}

      <label className="block font-medium">
        Service name

        <input
          name="serviceName"
          placeholder="Enter service name"
          required
          maxLength={100}
          className={fieldClass}
          defaultValue={
            state.values?.serviceName ??
            service?.serviceName
          }
        />
      </label>

      {/* Category dropdown */}

      <label className="block font-medium">
        Category

        <select
          name="category"
          required
          className={`${fieldClass} cursor-pointer`}
          defaultValue={selectedCategory}
        >
          <option value="" disabled>
            Select a category
          </option>

          {SERVICE_CATEGORIES.map((category) => (
            <option
              key={category}
              value={category}
            >
              {category}
            </option>
          ))}

          {/* Preserve older service categories */}

          {service &&
            service.category === selectedCategory &&
            !SERVICE_CATEGORIES.includes(
              selectedCategory
            ) && (
              <option value={selectedCategory}>
                {selectedCategory} (Existing category)
              </option>
            )}
        </select>
      </label>

      {/* Description */}

      <label className="block font-medium">
        Description

        <textarea
          name="description"
          placeholder="Describe the service..."
          required
          maxLength={2000}
          rows={5}
          className={`${fieldClass} resize-y`}
          defaultValue={
            state.values?.description ??
            service?.description
          }
        />
      </label>

      {/* Price and duration */}

      <div className="grid gap-5 sm:grid-cols-2">

        <label className="block font-medium">
          Price (BDT)

          <input
            name="price"
            type="number"
            placeholder="Enter price"
            required
            min="0.01"
            step="0.01"
            className={fieldClass}
            defaultValue={
              state.values?.price ??
              service?.price
            }
          />
        </label>

        <label className="block font-medium">
          Duration in minutes

          <input
            name="duration"
            type="number"
            placeholder="Enter duration"
            required
            min="1"
            step="1"
            className={fieldClass}
            defaultValue={
              state.values?.duration ??
              service?.duration
            }
          />
        </label>

      </div>

      {/* Service status */}

      <label className="block font-medium">
        Status

        <select
          name="status"
          className={`${fieldClass} cursor-pointer`}
          defaultValue={
            state.values?.status ??
            service?.status ??
            "active"
          }
        >
          <option value="active">
            Active
          </option>

          <option value="inactive">
            Inactive
          </option>
        </select>
      </label>

      {/* Current service image */}

      {service && (
        <div>
          <p className="mb-2 text-sm font-semibold">
            Current service photo
          </p>

          <div className="relative h-28 w-40 overflow-hidden rounded-xl">
            <Image
              src={serviceImage(service.image)}
              alt="Current service photo"
              fill
              sizes="160px"
              className="object-cover"
            />
          </div>
        </div>
      )}

      {/* Service image upload */}

      <label className="block font-medium">
        {service
          ? "Replace service photo (optional)"
          : "Service photo"}

        <input
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required={!service}
          className={`
            ${fieldClass}
            cursor-pointer
            file:mr-4
            file:rounded-lg
            file:border-0
            file:bg-[#005C47]
            file:px-4 file:py-2
            file:font-semibold
            file:text-white
            hover:file:bg-[#092C21]
          `}
        />

        <span className="mt-2 block text-sm text-[#4F6055]">
          JPG, PNG or WebP. Maximum 2 MB.
        </span>
      </label>

      {/* Error message */}

      {state.error && (
        <p
          role="alert"
          className="
            rounded-xl border border-red-200
            bg-red-50 p-3
            text-sm text-red-700
          "
        >
          {state.error}
        </p>
      )}

      {/* Form actions */}

      <div className="flex flex-wrap gap-3 border-t border-[#005C47]/10 pt-5">

        <AdminSubmit
          className="
            min-h-12 cursor-pointer
            rounded-xl bg-[#005C47]
            px-6 py-3
            font-semibold text-white
            transition-colors duration-300
            hover:bg-[#E0F354]
            hover:text-[#092C21]
            disabled:opacity-60
          "
        >
          {service
            ? "Save changes"
            : "Create service"}
        </AdminSubmit>

        <Link
          href="/dashboard/admin/services"
          className="
            inline-flex min-h-12
            items-center justify-center
            rounded-xl
            border border-[#005C47]/25
            px-6 py-3
            font-semibold text-[#005C47]
            transition-colors duration-300
            hover:bg-[#005C47]/10
          "
        >
          Cancel
        </Link>

      </div>
    </form>
  );
}
