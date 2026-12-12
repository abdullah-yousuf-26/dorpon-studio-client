
import Link from "next/link";
import { notFound } from "next/navigation";
import { RefreshPaymentStatus } from "@/components/dashboard/refresh-payment-status";
import { adminId } from "@/lib/admin";
import { formatPrice } from "@/lib/catalog";
import { dashboardData, displayDate, type Appointment } from "@/lib/dashboard";

export default async function PaymentResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ result: string }>;
  searchParams: Promise<{ appointment?: string }>;
}) {
  const [{ result }, query] = await Promise.all([params, searchParams]);
  const id = adminId(query.appointment);

  if (!id || (result !== "success" && result !== "cancel")) notFound();

  const { appointment } = await dashboardData<{ appointment: Appointment }>(
    "/api/appointments/" + id,
  );

  const paid = appointment.paymentStatus === "paid";
  const cancelled = appointment.status === "cancelled";
  const verifying = result === "success" && !paid && !cancelled;

  const heading = paid ? "Payment confirmed"
    : cancelled ? "Appointment cancelled"
    : verifying ? "Verifying your payment" : "Checkout cancelled";

  const description = paid ? "Your payment has been recorded."
    : cancelled ? "This appointment has been cancelled."
    : verifying ? "We’re waiting for Stripe to confirm your payment."
    : "You can return to My appointments and pay when you’re ready.";

  return (
    <section className="max-w-xl overflow-hidden rounded-2xl border border-[#D9D2C2] bg-white shadow-sm">
      <header className="border-b border-[#D9D2C2] bg-[#092C21] px-6 py-7 text-[#F8F2E6] sm:px-8">
        <div aria-live="polite">
          <h1 className="text-3xl font-semibold">{heading}</h1>
          <p className="mt-2 text-sm">{description}</p>
        </div>
      </header>

      <div className="grid gap-5 px-6 py-7 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="break-words text-lg font-semibold">{appointment.serviceName}</h2>
            <p className="mt-1 text-sm text-[#4F6055]">
              {displayDate(appointment.appointmentDate)} · {appointment.timeSlot} Dhaka time
            </p>
          </div>
          <p className="text-2xl font-semibold">{formatPrice(appointment.servicePrice)}</p>
        </div>

        {paid && cancelled && <p className="text-sm">This appointment was cancelled after payment.</p>}

        <div className="flex flex-wrap gap-2">
          <Link href="/dashboard/customer/appointments" className="button button-primary">
            My appointments
          </Link>
          {verifying && <RefreshPaymentStatus key={appointment.id} />}
        </div>
      </div>
    </section>
  );
}
