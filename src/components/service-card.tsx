import Image from "next/image";
import Link from "next/link";
import { formatPrice, serviceImage, type SalonService } from "@/lib/catalog";

export function ServiceCard({ service }: { service: SalonService }) {
  return (
    <article className="service-card">
      <div className="service-photo">
        <Image
          src={serviceImage(service.image)}
          alt=""
          fill
          sizes="(max-width: 600px) 94vw, (max-width: 960px) 46vw, 380px"
        />
      </div>

      <div className="service-body">
        <p className="service-category">{service.category}</p>
        <h3>{service.serviceName}</h3>
        <p className="service-description">{service.description}</p>

        <div className="service-meta">
          <strong>{formatPrice(service.price)}</strong>
          <span>{service.duration} min</span>
        </div>

        <Link
          className="text-link"
          href={"/services/" + service.id}
          aria-label={"View details for " + service.serviceName}
          prefetch={false}
        >
          View details <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
