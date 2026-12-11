import Image from "next/image";
import Link from "next/link";
import { ServiceCard } from "@/components/service-card";
import { catalogPath, getCatalog } from "@/lib/catalog";

const bookingSteps = [
  {
    title: "Choose a service",
    body: "Compare treatments, prices, and how much time to set aside.",
  },
  {
    title: "Request a time",
    body: "Sign in, pick your service, and send the studio an appointment request.",
  },
  {
    title: "Check your dashboard",
    body: "See when your request is confirmed and find your payment details there.",
  },
];

export default async function Home() {
  const catalog = await getCatalog({ limit: "6" });

  return (
    <main>
      <section className="hero" aria-labelledby="home-heading">
        <div className="hero-photo">
          <Image
            src="/catalog/studio.jpg"
            alt="Warmly lit salon with mirrors and styling chairs"
            fill
            sizes="(max-width: 720px) 100vw, 58vw"
            preload
          />
        </div>

        <div className="site-container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Hair &amp; beauty studio · Dhaka</p>
            <h1 id="home-heading">
              Look good.<br /><em>Feel great.</em>
            </h1>
            <p className="hero-description">
              From a fresh cut to a quiet moment of care, find the salon service that feels right for you.
            </p>
            <Link href="/services" className="button button-gold">
              Explore salon services <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="site-container section-space" aria-labelledby="featured-heading">
        <div className="section-heading">
          <h2 id="featured-heading">Featured services</h2>
          <Link href="/services" className="text-link">
            View all services <span aria-hidden="true">→</span>
          </Link>
        </div>

        {catalog?.services.length ? (
          <div className="service-grid">
            {catalog.services.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        ) : (
          <p className="empty-state">
            {catalog
              ? "Services will appear here when the studio adds them."
              : "The catalog is temporarily unavailable. Please try again soon."}
          </p>
        )}
      </section>

      {Boolean(catalog?.categories.length) && (
        <section className="category-section" aria-labelledby="category-heading">
          <div className="site-container section-space">
            <div className="section-heading">
              <h2 id="category-heading">Explore by category</h2>
            </div>

            <ul className="category-grid">
              {catalog?.categories.map((category) => (
                <li key={category}>
                  <Link href={catalogPath({ category })}>
                    {category} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section
        id="how-it-works"
        className="site-container section-space booking-section"
        aria-labelledby="booking-heading"
      >
        <div className="section-heading">
          <h2 id="booking-heading">How booking works</h2>
        </div>

        <ol className="booking-steps">
          {bookingSteps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
