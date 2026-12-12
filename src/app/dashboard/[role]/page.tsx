import { notFound, redirect } from "next/navigation";
import { dashboardData, type AppointmentSummary } from "@/lib/dashboard";
import { getDashboardUser } from "@/lib/dashboard-user";

export default async function RoleDashboardPage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;
  if (role !== "customer" && role !== "admin") notFound();

  const user = await getDashboardUser();
  if (user.role !== role) redirect("/dashboard/" + user.role);

  const stats = await dashboardData<AppointmentSummary>("/api/appointments/summary");

  const cards = [
    { label: "Appointment requests", value: stats.total },
    { label: "Pending", value: stats.pending },
    { label: "Confirmed", value: stats.confirmed },
    ...(role === "admin"
      ? [
          { label: "Registered customers", value: stats.customers },
          { label: "Active services", value: stats.activeServices },
          { label: "Successful payments", value: stats.paid },
        ]
      : [{ label: "Cancelled", value: stats.cancelled }]),
  ];

  return (
    <section>
      <header className="page-heading">
        <h1>{role === "admin" ? "Admin dashboard" : "Customer dashboard"}</h1>
        <p>Welcome, {user.name}.</p>
      </header>

      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ label, value }) => (
          <div key={label} className="rounded-2xl border border-[#D9D2C2] bg-white p-5">
            <dt className="text-sm font-medium text-[#4F6055]">{label}</dt>
            <dd className="mt-2 text-3xl font-semibold">{value ?? 0}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
