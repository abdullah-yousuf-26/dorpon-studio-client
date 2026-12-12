import Image from "next/image";
import Link from "next/link";
import { updateAppointmentStatus } from "@/app/dashboard/appointment-actions";
import { startAppointmentCheckout } from "@/app/dashboard/customer/payments/actions";
import { AdminFeedback, AdminSubmit } from "@/components/admin/feedback";
import { AdminPagination } from "@/components/admin/pagination";
import { adminId, type AdminList } from "@/lib/admin";
import { formatPrice, serviceImage } from "@/lib/catalog";
import { dashboardData, displayDate, type Appointment } from "@/lib/dashboard";

export type AppointmentSearch = {
  page?: string;
  appointment?: string;
  result?: string;
};

export async function AppointmentsList({
  role,
  search,
}: {
  role: "admin" | "customer";
  search: AppointmentSearch;
}) {
  const base = "/dashboard/" + role + "/appointments";
  const id = adminId(search.appointment);

  const [list, details] = await Promise.all([
    dashboardData<AdminList<Appointment>>(
      "/api/appointments?page=" + encodeURIComponent(search.page ?? "1"),
    ),
    id ? dashboardData<{ appointment: Appointment }>("/api/appointments/" + id) : null,
  ]);

  const appointment = details?.appointment;

  return (
    <section>
      <AdminFeedback result={search.result} />

      <header className="page-heading">
        <h1>{role === "admin" ? "Manage appointments" : "My appointments"}</h1>
        <p>{list.total} appointment {list.total === 1 ? "request" : "requests"}</p>
      </header>

      {(search.result === "checkoutFailed" || search.result === "checkoutChanged") && (
        <p role="alert" className="mb-4 rounded-xl border border-[#D9D2C2] bg-[#F8F2E6] p-4 text-sm">
          {search.result === "checkoutChanged"
            ? "Checkout is unavailable for this appointment. Refresh and check its payment status."
            : "We couldn’t open Stripe Checkout. Please try again."}
        </p>
      )}

      {appointment && (
        <section
          className="mb-5 rounded-2xl border border-[#D9D2C2] bg-[#F8F2E6] p-5"
          aria-label="Appointment details"
        >
          <h2 className="text-lg font-semibold">{appointment.serviceName}</h2>

          {role === "admin" && (
            <p className="mt-2 break-words text-sm">
              {appointment.customerName} · {appointment.customerEmail}
            </p>
          )}

          <p className="mt-2 text-sm">Requested on {displayDate(appointment.createdAt)}</p>
          <p className="mt-2 whitespace-pre-wrap break-words text-sm">
            {appointment.message || "No additional message."}
          </p>

          <Link href={base + "?page=" + list.page} className="text-link mt-3">
            Close details
          </Link>
        </section>
      )}

      {list.items.length === 0 && (
        <p className="empty-state">Appointment requests will appear here.</p>
      )}

      <ul className="grid gap-3">
        {list.items.map((item) => (
          <li key={item.id} className="rounded-2xl border border-[#D9D2C2] bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex min-w-0 gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={serviceImage(item.serviceImage)}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="break-words text-lg font-semibold">{item.serviceName}</h2>
                  <p className="text-sm text-[#4F6055]">
                    {item.serviceCategory} · {formatPrice(item.servicePrice)}
                  </p>
                  <p className="mt-1 text-sm">
                    {displayDate(item.appointmentDate)} · {item.timeSlot} Dhaka time
                  </p>
                  <p className="mt-1 text-sm">Requested {displayDate(item.createdAt)}</p>

                  {role === "admin" && (
                    <p className="mt-1 break-words text-sm">{item.customerName}</p>
                  )}

                  <p className="mt-2 text-sm font-semibold capitalize">
                    {item.status} · {item.paymentStatus}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href={base + "?page=" + list.page + "&appointment=" + item.id}
                  className="button button-outline"
                >
                  View details
                </Link>

                {role === "customer" && item.status === "confirmed" && item.paymentStatus === "unpaid" && (
                  <form action={startAppointmentCheckout}>
                    <input type="hidden" name="id" value={item.id} />
                    <AdminSubmit>Pay Now</AdminSubmit>
                  </form>
                )}

                {(item.status === "pending" || (role === "admin" && item.status === "confirmed")) && (
                  <form action={updateAppointmentStatus} className="flex flex-wrap gap-2">
                    <input type="hidden" name="id" value={item.id} />

                    <AdminSubmit name="status" value="cancelled" className="button button-outline">
                      Cancel appointment
                    </AdminSubmit>

                    {role === "admin" && item.status === "pending" && (
                      <AdminSubmit name="status" value="confirmed">Confirm</AdminSubmit>
                    )}
                  </form>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <AdminPagination href={base} page={list.page} totalPages={list.totalPages} />
    </section>
  );
}
