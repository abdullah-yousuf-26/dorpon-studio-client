import { AppointmentsList, type AppointmentSearch } from "@/components/dashboard/appointments-list";

export default async function CustomerAppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<AppointmentSearch>;
}) {
  return <AppointmentsList role="customer" search={await searchParams} />;
}
