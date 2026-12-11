import { ServiceForm } from "@/components/admin/service-form";

export default function NewServicePage() {
  return (
    <section>
      <header className="page-heading">
        <h1>Add service</h1>
        <p>Create a listing and upload a photo.</p>
      </header>

      <ServiceForm />
    </section>
  );
}
