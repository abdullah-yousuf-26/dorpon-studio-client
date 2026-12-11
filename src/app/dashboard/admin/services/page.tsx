import Image from "next/image";
import Link from "next/link";
import { AdminFeedback, AdminSubmit } from "@/components/admin/feedback";
import { AdminPagination } from "@/components/admin/pagination";
import { adminData, type AdminList, type AdminService } from "@/lib/admin";
import { formatPrice, serviceImage } from "@/lib/catalog";
import { changeService } from "./lifecycle";

const basePath = "/dashboard/admin/services";

export default async function AdminServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; result?: string }>;
}) {
  const { page, result } = await searchParams;
  const catalog = await adminData<AdminList<AdminService>>(
    "/services?page=" + encodeURIComponent(page ?? "1"),
  );

  return (
    <section>
      <AdminFeedback result={result} />

      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div className="page-heading mb-0">
          <h1>Manage services</h1>
          <p>{catalog.total} services in your catalog</p>
        </div>

        <Link className="button button-primary" href={basePath + "/new"}>
          Add service
        </Link>
      </header>

      {catalog.items.length === 0 && (
        <p className="empty-state">Add your first service to get started.</p>
      )}

      <ul className="grid gap-3">
        {catalog.items.map((service) => (
          <li key={service.id} className="rounded-2xl border border-[#D9D2C2] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={serviceImage(service.image)}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="break-words text-lg font-semibold">{service.serviceName}</h2>
                  <p className="text-sm text-[#4F6055]">
                    {service.category} · {formatPrice(service.price)} · {service.duration} min
                  </p>
                  <p className="mt-1 text-sm font-medium capitalize">{service.status}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-start gap-2">
                <Link className="button button-outline" href={basePath + "/" + service.id + "/edit"}>
                  Edit
                </Link>

                <form action={changeService}>
                  <input type="hidden" name="id" value={service.id} />
                  <input
                    type="hidden"
                    name="operation"
                    value={service.status === "active" ? "inactive" : "active"}
                  />
                  <AdminSubmit className="button button-outline">
                    {service.status === "active" ? "Deactivate" : "Activate"}
                  </AdminSubmit>
                </form>

                <details>
                  <summary className="cursor-pointer rounded-lg px-3 py-3 font-semibold text-red-800">
                    Delete
                  </summary>

                  <form action={changeService} className="mt-2">
                    <input type="hidden" name="id" value={service.id} />
                    <input type="hidden" name="operation" value="delete" />
                    <AdminSubmit className="button border-red-200 text-red-800">
                      Confirm delete
                    </AdminSubmit>
                  </form>
                </details>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <AdminPagination href={basePath} page={catalog.page} totalPages={catalog.totalPages} />
    </section>
  );
}
