import Image from "next/image";
import Link from "next/link";

import {
  AdminFeedback,
  AdminSubmit,
} from "@/components/admin/feedback";

import { AdminPagination } from "@/components/admin/pagination";

import {
  adminData,
  type AdminList,
  type AdminService,
} from "@/lib/admin";

import { formatPrice, serviceImage } from "@/lib/catalog";
import { changeService } from "./lifecycle";

import {
  DashboardHeading,
  DashboardIcon,
  DashboardEmpty,
  StatusBadge,
  dashboardPanel,
  accentAction,
  secondaryAction,
  dangerAction,
} from "@/components/dashboard/dashboard-ui";

const basePath = "/dashboard/admin/services";

export default async function AdminServicesPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    result?: string;
  }>;
}) {
  const { page, result } = await searchParams;

  const catalog = await adminData<AdminList<AdminService>>(
    `/services?page=${encodeURIComponent(page ?? "1")}`
  );

  return (
    <section>
      <AdminFeedback result={result} />

      <DashboardHeading
        title="Manage services"
        description={`${catalog.total} services in your catalog`}
        action={
          <Link
            href={`${basePath}/new`}
            className={accentAction}
          >
            <DashboardIcon name="plus" size={19} />
            Add service
          </Link>
        }
      />

      {!catalog.items.length && (
        <DashboardEmpty>
          Add your first service to get started.
        </DashboardEmpty>
      )}

      <ul className="grid gap-4">
        {catalog.items.map((service) => (
          <li
            key={service.id}
            className={`${dashboardPanel} transition-shadow hover:shadow-md`}
          >
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

              {/* Service information */}

              <div className="flex min-w-0 flex-1 items-center gap-4">

                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-[#F8F2E6] sm:size-24">
                  <Image
                    src={serviceImage(service.image)}
                    alt={service.serviceName}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#005C47]">
                    {service.category}
                  </p>

                  <h2 className="mt-1 wrap-anywhere text-lg font-semibold">
                    {service.serviceName}
                  </h2>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">

                    <strong className="text-[#005C47]">
                      {formatPrice(service.price)}
                    </strong>

                    <span className="flex items-center gap-1.5 text-[#4F6055]">
                      <DashboardIcon name="clock" size={16} />
                      {service.duration} min
                    </span>

                  </div>

                  <div className="mt-3">
                    <StatusBadge status={service.status} />
                  </div>
                </div>
              </div>

              {/* Management actions */}

              <div className="flex flex-wrap items-start gap-2 border-t border-[#005C47]/10 pt-4 xl:border-0 xl:pt-0">

                <Link
                  href={`${basePath}/${service.id}/edit`}
                  className={secondaryAction}
                >
                  Edit
                </Link>

                <form action={changeService}>
                  <input
                    type="hidden"
                    name="id"
                    value={service.id}
                  />

                  <input
                    type="hidden"
                    name="operation"
                    value={
                      service.status === "active"
                        ? "inactive"
                        : "active"
                    }
                  />

                  <AdminSubmit className={secondaryAction}>
                    {service.status === "active"
                      ? "Deactivate"
                      : "Activate"}
                  </AdminSubmit>
                </form>

                {/* Delete confirmation */}

                <details className="group">
                  <summary
                    className={`${dangerAction} list-none [&::-webkit-details-marker]:hidden`}
                  >
                    Delete
                  </summary>

                  <div className="mt-3 max-w-52 rounded-xl border border-red-200 bg-red-50 p-3">
                    <p className="mb-3 text-xs leading-relaxed text-red-700">
                      Are you sure you want to delete this service?
                    </p>

                    <form action={changeService}>
                      <input
                        type="hidden"
                        name="id"
                        value={service.id}
                      />

                      <input
                        type="hidden"
                        name="operation"
                        value="delete"
                      />

                      <AdminSubmit className={dangerAction}>
                        Confirm delete
                      </AdminSubmit>
                    </form>
                  </div>
                </details>

              </div>
            </div>
          </li>
        ))}
      </ul>

      <AdminPagination
        href={basePath}
        page={catalog.page}
        totalPages={catalog.totalPages}
      />
    </section>
  );
}
