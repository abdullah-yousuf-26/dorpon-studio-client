import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, serviceImage, type SalonService } from "@/lib/catalog";
import { authenticatedApiFetch, getDashboardUser } from "@/lib/dashboard-user";
import { serviceReturnPath } from "@/lib/service-navigation";

export const metadata = { title: "Service details" };

export default async function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const path = serviceReturnPath("/services/" + id);

  if (!path) notFound();

  const response = await authenticatedApiFetch("/api" + path, path);

  if (response.status === 404) notFound();
  if (!response.ok) throw new Error("Could not load this service.");

  const { service } = (await response.json()) as { service: SalonService };
  const user = await getDashboardUser();

  return (
    <main className="site-container catalog-page">
      <p className="back-link">
        <Link href="/services" className="text-link">
          <span aria-hidden="true">←</span> Browse services
        </Link>
      </p>

      <article className="detail-layout">
        <div className="detail-photo">
          <Image
            src={serviceImage(service.image)}
            alt=""
            fill
            sizes="(max-width: 720px) 94vw, 550px"
            preload
          />
        </div>

        <div className="detail-body">
          <p className="eyebrow">{service.category}</p>
          <h1>{service.serviceName}</h1>
          <p className="detail-description">{service.description}</p>

          <dl className="detail-meta">
            <div>
              <dt>Price</dt>
              <dd>{formatPrice(service.price)}</dd>
            </div>
            <div>
              <dt>Estimated duration</dt>
              <dd>{service.duration} minutes</dd>
            </div>
          </dl>

          {user.role === "customer" && (
            <Link href={path + "/book"} className="button button-primary mt-6">
              Request appointment
            </Link>
          )}
        </div>
      </article>
    </main>
  );
}
