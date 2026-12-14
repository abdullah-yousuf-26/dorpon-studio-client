import Image from "next/image";
import Link from "next/link";

import { updateAppointmentStatus } from "@/app/dashboard/appointment-actions";
import { startAppointmentCheckout } from "@/app/dashboard/customer/payments/actions";

import {
  AdminFeedback,
  AdminSubmit,
} from "@/components/admin/feedback";

import { AdminPagination } from "@/components/admin/pagination";
import { adminId, type AdminList } from "@/lib/admin";
import { formatPrice, serviceImage } from "@/lib/catalog";

import {
  dashboardData,
  displayDate,
  type Appointment,
} from "@/lib/dashboard";

import {
  DashboardHeading,
  DashboardIcon,
  DashboardEmpty,
  StatusBadge,
  dashboardPanel,
  primaryAction,
  secondaryAction,
  dangerAction,
  accentAction,
} from "./dashboard-ui";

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
  const isAdmin = role === "admin";
  const base = `/dashboard/${role}/appointments`;
  const id = adminId(search.appointment);

  const [list, details] = await Promise.all([
    dashboardData<AdminList<Appointment>>(
      `/api/appointments?page=${encodeURIComponent(search.page ?? "1")}`
    ),
    id
      ? dashboardData<{ appointment: Appointment }>(
          `/api/appointments/${id}`
        )
      : null,
  ]);

  const appointment = details?.appointment;

  return (
    <section>
      <AdminFeedback result={search.result} />

      <DashboardHeading
        title={
          isAdmin
            ? "Manage appointments"
            : "My appointments"
        }
        description={`${list.total} appointment requests`}
      />

      {/* Checkout feedback */}

      {(search.result === "checkoutFailed" ||
        search.result === "checkoutChanged") && (
        <p
          role="alert"
          className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
        >
          {search.result === "checkoutChanged"
            ? "Checkout is unavailable for this appointment. Refresh and check its payment status."
            : "We could not open Stripe Checkout. Please try again."}
        </p>
      )}

      {/* Appointment details panel */}

      {appointment && (
        <section
          className={`${dashboardPanel} mb-6 border-l-4 border-l-[#005C47]`}
          aria-label="Appointment details"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">
              {appointment.serviceName}
            </h2>

            <StatusBadge status={appointment.status} />
          </div>

          {isAdmin && (
            <p className="mt-3 wrap-anywhere text-sm text-[#4F6055]">
              {appointment.customerName} · {appointment.customerEmail}
            </p>
          )}

          <p className="mt-3 text-sm">
            Requested on {displayDate(appointment.createdAt)}
          </p>

          <div className="mt-4 rounded-xl bg-[#F8F2E6] p-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#005C47]">
              Appointment message
            </p>

            <p className="whitespace-pre-wrap wrap-anywhere text-sm leading-relaxed">
              {appointment.message || "No additional message."}
            </p>
          </div>

          <Link
            href={`${base}?page=${list.page}`}
            className={`${secondaryAction} mt-4`}
          >
            Close details
          </Link>
        </section>
      )}

      {!list.items.length && (
        <DashboardEmpty>
          Appointment requests will appear here.
        </DashboardEmpty>
      )}

      {/* Appointment cards */}

      <ul className="grid gap-4">
        {list.items.map((item) => (
          <li key={item.id} className={dashboardPanel}>

            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

              <div className="flex min-w-0 flex-1 items-start gap-4">

                {/* Service image */}

                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-[#F8F2E6] sm:size-24">
                  <Image
                    src={serviceImage(item.serviceImage)}
                    alt={item.serviceName}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>

                {/* Appointment information */}

                <div className="min-w-0">
                  <h2 className="wrap-anywhere text-lg font-semibold text-[#092C21]">
                    {item.serviceName}
                  </h2>

                  <p className="mt-1 text-sm text-[#4F6055]">
                    {item.serviceCategory} · {formatPrice(item.servicePrice)}
                  </p>

                  <div className="mt-3 grid gap-2 text-sm">

                    <div className="flex items-start gap-2">
                      <span className="text-[#005C47]">
                        <DashboardIcon name="calendar" size={17} />
                      </span>
                      <span>
                        {displayDate(item.appointmentDate)}
                        {" · "}
                        {item.timeSlot} Dhaka time
                      </span>
                    </div>

                    {isAdmin && (
                      <div className="flex items-start gap-2">
                        <span className="text-[#005C47]">
                          <DashboardIcon name="user" size={17} />
                        </span>
                        <span className="wrap-anywhere">
                          {item.customerName}
                        </span>
                      </div>
                    )}

                    <p className="text-xs text-[#4F6055]">
                      Requested {displayDate(item.createdAt)}
                    </p>
                  </div>

                  {/* Status badges */}

                  <div className="mt-4 flex flex-wrap gap-2">
                    <StatusBadge status={item.status} />
                    <StatusBadge status={item.paymentStatus} />
                  </div>
                </div>
              </div>

              {/* Appointment actions */}

              <div className="flex shrink-0 flex-wrap gap-2 border-t border-[#005C47]/10 pt-4 xl:max-w-[300px] xl:justify-end xl:border-0 xl:pt-0">

                <Link
                  href={`${base}?page=${list.page}&appointment=${item.id}`}
                  className={secondaryAction}
                >
                  View details
                  <DashboardIcon name="arrow" size={16} />
                </Link>

                {!isAdmin &&
                  item.status === "confirmed" &&
                  item.paymentStatus === "unpaid" && (
                    <form action={startAppointmentCheckout}>
                      <input type="hidden" name="id" value={item.id} />

                      <AdminSubmit className={accentAction}>
                        Pay now
                      </AdminSubmit>
                    </form>
                  )}

                {(item.status === "pending" ||
                  (isAdmin && item.status === "confirmed")) && (
                  <form
                    action={updateAppointmentStatus}
                    className="flex flex-wrap gap-2"
                  >
                    <input type="hidden" name="id" value={item.id} />

                    <AdminSubmit
                      name="status"
                      value="cancelled"
                      className={dangerAction}
                    >
                      Cancel appointment
                    </AdminSubmit>

                    {isAdmin && item.status === "pending" && (
                      <AdminSubmit
                        name="status"
                        value="confirmed"
                        className={primaryAction}
                      >
                        Confirm
                      </AdminSubmit>
                    )}
                  </form>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <AdminPagination
        href={base}
        page={list.page}
        totalPages={list.totalPages}
      />
    </section>
  );
}
