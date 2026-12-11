"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { saveService } from "@/app/dashboard/admin/services/save-service";
import { serviceImage } from "@/lib/catalog";
import type { AdminService } from "@/lib/admin";
import { AdminSubmit } from "./feedback";

const field = "mt-1 w-full rounded-xl border border-[#D9D2C2] bg-white px-3 py-2.5";

export function ServiceForm({ service }: { service?: AdminService }) {
  const [state, submit] = useActionState(saveService, { error: "" });

  useEffect(() => {
    if (state.error) toast.error(state.error);
  }, [state]);

  return (
    <form action={submit} className="grid gap-4 rounded-2xl border border-[#D9D2C2] bg-[#F8F2E6] p-4 sm:p-6">
      {service && <input type="hidden" name="id" value={service.id} />}

      <label className="font-medium">
        Service name
        <input
          name="serviceName"
          required
          maxLength={100}
          className={field}
          defaultValue={state.values?.serviceName ?? service?.serviceName}
        />
      </label>

      <label className="font-medium">
        Category
        <input
          name="category"
          required
          maxLength={80}
          className={field}
          defaultValue={state.values?.category ?? service?.category}
        />
      </label>

      <label className="font-medium">
        Description
        <textarea
          name="description"
          required
          maxLength={2000}
          rows={4}
          className={field}
          defaultValue={state.values?.description ?? service?.description}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="font-medium">
          Price (BDT)
          <input
            name="price"
            type="number"
            required
            min="0.01"
            step="0.01"
            className={field}
            defaultValue={state.values?.price ?? service?.price}
          />
        </label>

        <label className="font-medium">
          Duration in minutes
          <input
            name="duration"
            type="number"
            required
            min="1"
            step="1"
            className={field}
            defaultValue={state.values?.duration ?? service?.duration}
          />
        </label>
      </div>

      <label className="font-medium">
        Status
        <select
          name="status"
          className={field}
          defaultValue={state.values?.status ?? service?.status ?? "active"}
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </label>

      {service && (
        <div className="relative h-24 w-32 overflow-hidden rounded-lg">
          <Image
            src={serviceImage(service.image)}
            alt="Current service photo"
            fill
            sizes="128px"
            className="object-cover"
          />
        </div>
      )}

      <label className="font-medium">
        {service ? "Replace service photo (optional)" : "Service photo"}
        <input
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required={!service}
          className={field}
        />
        <span className="mt-1 block text-sm text-[#4F6055]">
          JPEG, PNG, or WebP. Up to 2 MB.
        </span>
      </label>

      {state.error && <p role="alert" className="text-sm text-red-800">{state.error}</p>}

      <div className="flex flex-wrap gap-3">
        <AdminSubmit>{service ? "Save changes" : "Create service"}</AdminSubmit>
        <Link href="/dashboard/admin/services" className="button button-outline">
          Cancel
        </Link>
      </div>
    </form>
  );
}
