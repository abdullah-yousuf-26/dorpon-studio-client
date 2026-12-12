import Form from "next/form";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { BookingForm } from "@/components/dashboard/booking-form";
import { formatPrice, type SalonService } from "@/lib/catalog";
import {
  dashboardData,
  displayDate,
  isCalendarDate,
  todayInDhaka,
} from "@/lib/dashboard";
import { getDashboardUser } from "@/lib/dashboard-user";
import { serviceReturnPath } from "@/lib/service-navigation";

export default async function BookServicePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ date?: string }>;
}) {
  const { id } = await params;
  const path = serviceReturnPath("/services/" + id);

  if (!path) notFound();

  const { service } = await dashboardData<{ service: SalonService }>("/api" + path, path);
  const user = await getDashboardUser();

  if (user.role !== "customer") redirect(path);

  const { date } = await searchParams;
  const today = todayInDhaka();
  const selected = isCalendarDate(date) && date >= today ? date : today;

  const { slots } = await dashboardData<{ slots: string[] }>(
    "/api/appointments/slots?date=" + selected,
    path,
  );

  return (
    <main className="site-container catalog-page">
      <div className="mx-auto max-w-2xl">
        <Link href={path} className="text-link mb-4">Back to service</Link>

        <header className="page-heading">
          <h1>Request an appointment</h1>
          <p>{service.serviceName} · {formatPrice(service.price)} · {service.duration} min</p>
        </header>

        <Form action={path + "/book"} className="flex flex-wrap items-end gap-3">
          <label className="font-medium">
            Appointment date
            <input
              name="date"
              type="date"
              required
              min={today}
              defaultValue={selected}
              key={selected}
              className="mt-1 block rounded-xl border border-[#D9D2C2] bg-white p-2.5"
            />
          </label>

          <button type="submit" className="button button-outline">
            Show available times
          </button>
        </Form>

        <BookingForm
          key={selected}
          date={selected}
          dateLabel={displayDate(selected)}
          serviceId={id}
          slots={slots}
        />
      </div>
    </main>
  );
}
