import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import {
  catalogPath,
  getCatalog,
  formatPrice,
  serviceImage,
  type CatalogFilters,
  type SalonService,
} from "@/lib/catalog";

import styles from "./services.module.css";

export const metadata = {
  title: "Browse services",
};

/* =========================================
   ICONS
========================================= */

type IconName =
  | "search"
  | "arrow"
  | "chevron"
  | "clock"
  | "scissors"
  | "droplet"
  | "flower"
  | "face"
  | "brush"
  | "massage"
  | "nails";

const iconPaths: Record<IconName, ReactNode> = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 5 5" />
    </>
  ),

  arrow: (
    <>
      <path d="M4 12h15" />
      <path d="m14 7 5 5-5 5" />
    </>
  ),

  chevron: <path d="m6 9 6 6 6-6" />,

  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l4 3" />
    </>
  ),

  scissors: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="m8 8 14 14M8 16 22 2" />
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
};

function Icon({
  name,
  size = 22,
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
   CATEGORY ICONS
========================================= */

function getCategoryIcon(category: string): IconName {
  const name = category.toLowerCase();

  if (
    name.includes("color") ||
    name.includes("colour")
  ) {
    return "droplet";
  }

  if (
    name.includes("nail") ||
    name.includes("manicure") ||
    name.includes("pedicure")
  ) {
    return "nails";
  }

  if (
    name.includes("spa") ||
    name.includes("massage")
  ) {
    return "massage";
  }

  if (
    name.includes("facial") ||
    name.includes("skin")
  ) {
    return "face";
  }

  if (
    name.includes("makeup") ||
    name.includes("make-up")
  ) {
    return "brush";
  }

  if (
    name.includes("treatment") ||
    name.includes("beauty")
  ) {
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
   SERVICE CARD
========================================= */

function CatalogServiceCard({
  service,
}: {
  service: SalonService;
}) {
  return (
    <article className={styles.serviceCard}>
      {/* Service photograph */}

      <div className={styles.imageContainer}>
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

        {/* Overlapping category badge */}

        <div className={styles.categoryBadge}>
          <Icon
            name={getCategoryIcon(service.category)}
            size={19}
          />

          <span>{service.category}</span>
        </div>
      </div>

      {/* Card content */}

      <div className={styles.serviceBody}>
        <h3 className={styles.serviceTitle}>
          {service.serviceName}
        </h3>

        <p className={styles.serviceDescription}>
          {service.description}
        </p>

        {/* Price, duration and details */}

        <div className={styles.serviceFooter}>
          <div className={styles.serviceMeta}>
            <strong className={styles.servicePrice}>
              {formatPrice(service.price)}
            </strong>

            <span
              className={styles.metaDivider}
              aria-hidden="true"
            />

            <span className={styles.serviceDuration}>
              <Icon name="clock" size={18} />

              {service.duration} min
            </span>
          </div>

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
  );
}

/* =========================================
   EXISTING FILTER LOGIC
========================================= */

const sortOptions = [
  "newest",
  "price-asc",
  "price-desc",
];

function text(
  value: string | string[] | undefined
) {
  return typeof value === "string"
    ? value.trim().slice(0, 80)
    : "";
}

/* =========================================
   SERVICES PAGE
========================================= */

export default async function BrowseServicesPage({
  searchParams,
}: {
  searchParams: Promise<
    Record<string, string | string[] | undefined>
  >;
}) {
  const params = await searchParams;

  const requestedSort = text(params.sort);

  const filters = {
    q: text(params.q),

    category: text(params.category),

    sort: sortOptions.includes(requestedSort)
      ? requestedSort
      : "newest",
  };

  const catalog = await getCatalog({
    ...filters,
    page: text(params.page),
  });

  const pageLink = (page: number) =>
    catalogPath({
      ...filters,
      page: String(page),
    } satisfies CatalogFilters);

  const isFiltered = Boolean(
    filters.q ||
    filters.category ||
    filters.sort !== "newest"
  );

  return (
    <main className={styles.servicesPage}>
      {/* ==================================
          SERVICES HERO
      ================================== */}

      <section
        className={styles.hero}
        aria-labelledby="services-heading"
      >
        {/* Hero background photograph */}

        <div
          className={styles.heroImage}
          aria-hidden="true"
        >
          <Image
            src="/catalog/studio.jpg"
            alt=""
            fill
            sizes="(max-width: 720px) 100vw, 60vw"
            preload
          />
        </div>

        {/* Hero content */}

        <div className={styles.container}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>
              Our Services
            </p>

            <h1
              id="services-heading"
              className={styles.heroTitle}
            >
              Salon services
            </h1>

            <p className={styles.heroDescription}>
              Find your next cut, color, treatment,
              or massage at ease.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================
          FLOATING FILTER BAR
      ================================== */}

      <div
        className={`${styles.container} ${styles.filterContainer}`}
      >
        <Form
          action="/services"
          className={styles.filterForm}
          key={JSON.stringify(filters)}
        >
          {/* Search services */}

          <label className={styles.filterField}>
            <span className={styles.filterLabel}>
              Search services
            </span>

            <div className={styles.inputWrapper}>
              <span className={styles.searchIcon}>
                <Icon name="search" size={20} />
              </span>

              <input
                type="search"
                name="q"
                placeholder="Try cut or facial..."
                defaultValue={filters.q}
                maxLength={80}
                className={styles.searchInput}
              />
            </div>
          </label>

          {/* Category */}

          <label className={styles.filterField}>
            <span className={styles.filterLabel}>
              Category
            </span>

            <div className={styles.selectWrapper}>
              <select
                name="category"
                defaultValue={filters.category}
                className={styles.filterSelect}
              >
                <option value="">
                  All categories
                </option>

                {filters.category &&
                  !catalog?.categories.includes(
                    filters.category
                  ) && (
                    <option value={filters.category}>
                      {filters.category}
                    </option>
                  )}

                {catalog?.categories.map(
                  (category) => (
                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>
                  )
                )}
              </select>

              <span className={styles.selectIcon}>
                <Icon name="chevron" size={17} />
              </span>
            </div>
          </label>

          {/* Sort by */}

          <label className={styles.filterField}>
            <span className={styles.filterLabel}>
              Sort by
            </span>

            <div className={styles.selectWrapper}>
              <select
                name="sort"
                defaultValue={filters.sort}
                className={styles.filterSelect}
              >
                <option value="newest">
                  Featured order
                </option>

                <option value="price-asc">
                  Price: low to high
                </option>

                <option value="price-desc">
                  Price: high to low
                </option>
              </select>

              <span className={styles.selectIcon}>
                <Icon name="chevron" size={17} />
              </span>
            </div>
          </label>

          {/* Apply filters */}

          <button
            type="submit"
            className={styles.applyButton}
          >
            Apply filters

            <Icon name="arrow" size={19} />
          </button>
        </Form>
      </div>

      {/* ==================================
          SERVICE RESULTS
      ================================== */}

      <section
        className={`${styles.container} ${styles.resultsSection}`}
        aria-labelledby="results-heading"
      >
        <h2
          id="results-heading"
          className={styles.visuallyHidden}
        >
          Service results
        </h2>

        {/* Catalog unavailable */}

        {!catalog && (
          <div
            className={styles.emptyState}
            role="status"
          >
            <Icon name="flower" size={38} />

            <h3>Services temporarily unavailable</h3>

            <p>
              We couldn&apos;t load the service
              catalog. Please try again.
            </p>

            <Link
              href={catalogPath(filters)}
              className={styles.resetButton}
            >
              Try again

              <Icon name="arrow" size={18} />
            </Link>
          </div>
        )}

        {catalog && (
          <>
            {/* Results count and clear filters */}

            <div className={styles.resultsSummary}>
              <p>
                Showing{" "}
                <strong>{catalog.total}</strong>{" "}
                {catalog.total === 1
                  ? "service"
                  : "services"}
              </p>

              {isFiltered && (
                <Link
                  href="/services"
                  className={styles.clearFilters}
                >
                  Clear filters
                </Link>
              )}
            </div>

            {/* Dynamic service cards */}

            {catalog.services.length ? (
              <div className={styles.servicesGrid}>
                {catalog.services.map((service) => (
                  <CatalogServiceCard
                    key={service.id}
                    service={service}
                  />
                ))}
              </div>
            ) : (
              <div
                className={styles.emptyState}
                role="status"
              >
                <Icon name="search" size={38} />

                <h3>No services found</h3>

                <p>
                  Try a different search term or
                  select another category.
                </p>

                <Link
                  href="/services"
                  className={styles.resetButton}
                >
                  View all services

                  <Icon name="arrow" size={18} />
                </Link>
              </div>
            )}

            {/* Pagination */}

            {catalog.totalPages > 1 && (
              <nav
                className={styles.pagination}
                aria-label="Catalog pages"
              >
                {catalog.page > 1 && (
                  <Link
                    href={pageLink(catalog.page - 1)}
                    className={styles.paginationButton}
                  >
                    <span className={styles.previousIcon}>
                      <Icon name="arrow" size={18} />
                    </span>

                    Previous
                  </Link>
                )}

                <span className={styles.pageNumber}>
                  Page {catalog.page} of{" "}
                  {catalog.totalPages}
                </span>

                {catalog.page < catalog.totalPages && (
                  <Link
                    href={pageLink(catalog.page + 1)}
                    className={styles.paginationButton}
                  >
                    Next

                    <Icon name="arrow" size={18} />
                  </Link>
                )}
              </nav>
            )}
          </>
        )}
      </section>
    </main>
  );
}
