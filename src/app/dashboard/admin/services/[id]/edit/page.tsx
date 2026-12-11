import { notFound } from "next/navigation";
import { ServiceForm } from "@/components/admin/service-form";
import { adminData, adminId, type AdminService } from "@/lib/admin";

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = adminId((await params).id);
  if (!id) notFound();

  const { service } = await adminData<{ service: AdminService }>("/services/" + id);

  return (
    <section>
      <header className="page-heading">
        <h1>Edit service</h1>
        <p>{service.serviceName}</p>
      </header>

      <ServiceForm service={service} />
    </section>
  );
}
