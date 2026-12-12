import { AppointmentsList, type AppointmentSearch } from "@/components/dashboard/appointments-list";

export default async function AdminAppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<AppointmentSearch>;
}) {
  return <AppointmentsList role="admin" search={await searchParams} />;
}
