import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import {
  catalogPath,
  getCatalog,
  formatPrice,
  serviceImage,
} from "@/lib/catalog";

import styles from "./home-sections.module.css";

/* =========================================
   ICONS
========================================= */

type IconName =
  | "scissors"
  | "droplet"
  | "flower"
  | "face"
  | "brush"
  | "massage"
  | "nails"
  | "calendar"
  | "clock"
  | "check"
  | "shield"
  | "diamond"
  | "arrow";

const iconPaths: Record<IconName, ReactNode> = {
  scissors: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M8 8l14 14M8 16 22 2" />
    </>
  ),

  droplet: (
    <path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Z" />
  ),

  flower: (
    <>
      <path d="M12 21C4 21 2 15 2 10c5 0 9 4 10 11Z" />
      <path d="M12 21c8 0 10-6 10-11-5 0-9 4-10 11Z" />
      <path d="M12 21C5 12 8 6 12 2c4 4 7 10 0 19Z" />
    </>
  ),

  face: (
    <>
      <path d="M12 3c-5 0-8 4-8 9 0 6 4 10 8 10s8-4 8-10c0-5-3-9-8-9Z" />
      <path d="M7 11h3m4 0h3M10 17q2 2 4 0" />
    </>
  ),

  brush: (
    <>
      <path d="M9 13 17 3q2-2 4 0t0 4L11 16Z" />
      <path d="M9 13c-5 0-3 6-7 8 6 2 11-1 9-5" />
    </>
  ),

  massage: (
    <>
      <ellipse cx="12" cy="18" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="7" ry="3" />
      <ellipse cx="12" cy="6" rx="4" ry="3" />
    </>
  ),

  nails: (
    <>
      <rect x="9" y="2" width="6" height="7" rx="1" />
      <rect x="6" y="9" width="12" height="13" rx="3" />
      <path d="M9 15h6" />
    </>
  ),

  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 2v6M17 2v6M3 11h18" />
      <path d="M7 15h2m4 0h2m-8 3h2m4 0h2" />
    </>
  ),

  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l4 3" />
    </>
  ),

  check: <path d="m5 12 4 4L19 6" />,

  shield: (
    <>
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),

  diamond: (
    <>
      <path d="M6 3h12l4 6-10 13L2 9Z" />
      <path d="M2 9h20m-11-6L6 9l6 13 6-13-5-6" />
    </>
  ),

  arrow: (
    <>
      <path d="M4 12h15" />
      <path d="m14 7 5 5-5 5" />
    </>
  ),
};

function Icon({
  name,
  size = 24,
}: {
  name: IconName;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

/* =========================================
   CATEGORY ICON SELECTION
========================================= */

function getCategoryIcon(category: string): IconName {
  const name = category.toLowerCase();

  if (name.includes("color") || name.includes("colour")) {
    return "droplet";
  }

  if (name.includes("nail") || name.includes("manicure")) {
    return "nails";
  }

  if (
    name.includes("massage") ||
    name.includes("spa") ||
    name.includes("pedicure")
  ) {
    return "massage";
  }

  if (name.includes("skin") || name.includes("facial")) {
    return "face";
  }

  if (name.includes("makeup") || name.includes("make-up")) {
    return "brush";
  }

  if (name.includes("treatment") || name.includes("beauty")) {
    return "flower";
  }

  if (
    name.includes("hair") ||
    name.includes("cut") ||
    name.includes("styling")
  ) {
    return "scissors";
  }

  return "flower";
}

/* =========================================
   BOOKING STEPS
========================================= */

const bookingSteps: {
  title: string;
  description: string;
  icon: IconName;
}[] = [
  {
    title: "Choose a Service",
    description:
      "Browse our services and find what you need.",
    icon: "calendar",
  },
  {
    title: "Pick a Time",
    description:
      "Select your preferred date and request an appointment.",
    icon: "clock",
  },
  {
    title: "Confirm Your Booking",
    description:
      "Check your dashboard for studio confirmation and payment details.",
    icon: "check",
  },
];

/* =========================================
   HOMEPAGE
========================================= */

export default async function Home() {
  const catalog = await getCatalog({ limit: "6" });

  return (
    <main>

      {/* ==================================
          EXISTING HERO SECTION
      ================================== */}

      <section
        className="dorpon-hero"
        aria-labelledby="home-heading"
      >
        <div className="dorpon-hero-image">
          <Image
            src="/catalog/studio.jpg"
            alt="Warmly lit salon with mirrors and styling chairs"
            fill
            sizes="(max-width: 780px) 100vw, 65vw"
            preload
          />
        </div>

        <div className="dorpon-hero-content">
          <div className="dorpon-hero-copy">

            <p className="dorpon-hero-eyebrow">
              Hair &amp; beauty studio · Dhaka
            </p>

            <h1
              id="home-heading"
              className="dorpon-hero-heading"
            >
              Look good.
              <em>Feel great.</em>
            </h1>

            <p className="dorpon-hero-description">
              From a fresh cut to a quiet moment of care,
              find the salon service that feels right for you.
            </p>

            <Link
              href="/services"
              className="dorpon-hero-cta"
            >
              Explore salon services
              <span aria-hidden="true">→</span>
            </Link>

            <div className="dorpon-hero-features">

              <div className="dorpon-hero-feature">
                <Icon name="scissors" size={21} />
                <span>Expert Stylists</span>
              </div>

              <div className="dorpon-hero-feature">
                <Icon name="diamond" size={21} />
                <span>Premium Care</span>
              </div>

              <div className="dorpon-hero-feature">
                <Icon name="shield" size={21} />
                <span>Relaxing Experience</span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          FEATURED SERVICES
      ================================== */}

      <section
        className={styles.featuredSection}
        aria-labelledby="featured-heading"
      >
        <div className={styles.container}>

          {/* Section heading */}

          <div className={styles.featuredHeader}>
            <div>
              <p className={styles.eyebrow}>
                Our Services
              </p>

              <h2
                id="featured-heading"
                className={styles.sectionTitle}
              >
                Featured services
              </h2>

              <p className={styles.sectionDescription}>
                From haircut to hair color, skincare to spa —
                professional care for your unique beauty.
              </p>
            </div>

            <Link
              href="/services"
              className={styles.viewAllButton}
            >
              View all services
              <Icon name="arrow" size={18} />
            </Link>
          </div>

          {/* Featured service cards */}

          {catalog?.services.length ? (
            <div className={styles.serviceGrid}>

              {catalog.services.map((service) => (
                <article
                  key={service.id}
                  className={styles.serviceCard}
                >

                  {/* Service image */}

                  <div className={styles.serviceImage}>
                    <Image
                      src={serviceImage(service.image)}
                      alt={service.serviceName}
                      fill
                      sizes="
                        (max-width: 600px) 94vw,
                        (max-width: 960px) 46vw,
                        410px
                      "
                    />
                  </div>

                  {/* Card content */}

                  <div className={styles.serviceBody}>
                    <div className={styles.serviceInfo}>

                      <div className={styles.serviceIcon}>
                        <Icon
                          name={getCategoryIcon(
                            service.category
                          )}
                          size={25}
                        />
                      </div>

                      <div className={styles.serviceText}>
                        <h3>{service.serviceName}</h3>

                        <p>{service.description}</p>
                      </div>
                    </div>

                    {/* Price and details */}

                    <div className={styles.serviceFooter}>
                      <strong className={styles.servicePrice}>
                        {formatPrice(service.price)}
                      </strong>

                      <span
                        className={styles.serviceDivider}
                        aria-hidden="true"
                      />

                      <Link
                        href={`/services/${service.id}`}
                        className={styles.detailsLink}
                        aria-label={`View details for ${service.serviceName}`}
                        prefetch={false}
                      >
                        View details
                        <Icon name="arrow" size={17} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}

            </div>
          ) : (
            <p className="empty-state">
              {catalog
                ? "Services will appear here when the studio adds them."
                : "The catalog is temporarily unavailable. Please try again soon."}
            </p>
          )}
        </div>
      </section>

      {/* ==================================
          EXPLORE BY CATEGORY
      ================================== */}

      {Boolean(catalog?.categories.length) && (
        <section
          className={styles.categorySection}
          aria-labelledby="category-heading"
        >

          {/* Left-side content */}

          <div className={styles.container}>
            <div className={styles.categoryContent}>

              <p className={styles.eyebrow}>
                Explore
              </p>

              <h2
                id="category-heading"
                className={styles.sectionTitle}
              >
                Explore by category
              </h2>

              <p className={styles.sectionDescription}>
                Find the perfect service that matches your
                style and needs.
              </p>

              {/* Category buttons */}

              <ul className={styles.categoryGrid}>
                {catalog?.categories.map((category) => (
                  <li key={category}>
                    <Link
                      href={catalogPath({ category })}
                      className={styles.categoryButton}
                    >

                      <span className={styles.categoryIcon}>
                        <Icon
                          name={getCategoryIcon(category)}
                          size={26}
                        />
                      </span>

                      <span className={styles.categoryName}>
                        {category}
                      </span>

                      <span className={styles.categoryArrow}>
                        <Icon name="arrow" size={18} />
                      </span>

                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right-side salon photograph */}

          <div className={styles.categoryImage}>
            <Image
              src="/catalog/studio.jpg"
              alt="Dorpon Studio salon interior"
              fill
              sizes="(max-width: 800px) 100vw, 42vw"
            />
          </div>

        </section>
      )}

      {/* ==================================
          HOW BOOKING WORKS
      ================================== */}

      <section
        id="how-it-works"
        className={styles.bookingSection}
        aria-labelledby="booking-heading"
      >
        <div className={styles.container}>

          <div className={styles.bookingLayout}>

            {/* Left-side booking process */}

            <div className={styles.bookingContent}>
              <p className={styles.eyebrow}>
                Our Process
              </p>

              <h2
                id="booking-heading"
                className={styles.sectionTitle}
              >
                How booking works
              </h2>

              <p className={styles.sectionDescription}>
                Get your appointment in just a few simple steps.
              </p>

              {/* Connected booking steps */}

              <ol className={styles.bookingSteps}>
                {bookingSteps.map((step, index) => (
                  <li
                    key={step.title}
                    className={styles.bookingStep}
                  >

                    <div className={styles.stepIcon}>
                      <Icon
                        name={step.icon}
                        size={30}
                      />
                    </div>

                    <div className={styles.stepText}>
                      <h3>
                        {index + 1}. {step.title}
                      </h3>

                      <p>{step.description}</p>
                    </div>

                  </li>
                ))}
              </ol>
            </div>

            {/* Right-side appointment card */}

            <aside className={styles.bookingCard}>

              <div className={styles.bookingCardIcon}>
                <Icon name="calendar" size={48} />
              </div>

              <h3>Book Your Appointment Today</h3>

              <p>Step into a more confident you.</p>

              <Link
                href="/services"
                className={styles.bookNowButton}
              >
                Book Now
                <Icon name="arrow" size={20} />
              </Link>

            </aside>
          </div>
        </div>
      </section>

    </main>
  );
}