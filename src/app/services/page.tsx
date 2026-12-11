import Form from "next/form";
import Link from "next/link";
import { ServiceCard } from "@/components/service-card";
import { catalogPath, getCatalog, type CatalogFilters } from "@/lib/catalog";

export const metadata = { title: "Browse services" };

const sortOptions = ["newest", "price-asc", "price-desc"];

function text(value: string | string[] | undefined) {
  return typeof value === "string" ? value.trim().slice(0, 80) : "";
}

export default async function BrowseServicesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const requestedSort = text(params.sort);
  const filters = {
    q: text(params.q),
    category: text(params.category),
    sort: sortOptions.includes(requestedSort) ? requestedSort : "newest",
  };

  const catalog = await getCatalog({ ...filters, page: text(params.page) });
  const pageLink = (page: number) =>
    catalogPath({ ...filters, page: String(page) } satisfies CatalogFilters);
  const isFiltered = filters.q || filters.category || filters.sort !== "newest";

  return (
    <main className="site-container catalog-page">
      <header className="page-heading">
        <h1>Salon services</h1>
        <p>Find your next cut, color, treatment, or moment of care.</p>
      </header>

      <Form action="/services" className="filter-form" key={JSON.stringify(filters)}>
        <label>
          <span>Search services</span>
          <input
            type="search"
            name="q"
            placeholder="Try cut or facial"
            defaultValue={filters.q}
            maxLength={80}
          />
        </label>

        <label>
          <span>Category</span>
          <select name="category" defaultValue={filters.category}>
            <option value="">All categories</option>
            {catalog?.categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>

        <label>
          <span>Sort by</span>
          <select name="sort" defaultValue={filters.sort}>
            <option value="newest">Featured order</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>

        <button className="button button-primary" type="submit">Apply filters</button>
      </Form>

      {!catalog && (
        <div className="empty-state" role="status">
          <p>The catalog is temporarily unavailable.</p>
          <Link href={catalogPath(filters)} className="text-link">Try again</Link>
        </div>
      )}

      {catalog && (
        <>
          <div className="catalog-summary">
            <p>{catalog.total} {catalog.total === 1 ? "service" : "services"}</p>
            {isFiltered && <Link href="/services" className="text-link">Clear filters</Link>}
          </div>

          {catalog.services.length ? (
            <section aria-labelledby="results-heading">
              <h2 id="results-heading" className="sr-only">Service results</h2>
              <div className="service-grid">
                {catalog.services.map((service) => <ServiceCard key={service.id} service={service} />)}
              </div>
            </section>
          ) : (
            <p className="empty-state">No services match these filters. Try a different name or category.</p>
          )}

          {catalog.totalPages > 1 && (
            <nav className="pagination" aria-label="Catalog pages">
              {catalog.page > 1 && (
                <Link href={pageLink(catalog.page - 1)} className="button button-outline">
                  Previous
                </Link>
              )}

              <span>Page {catalog.page} of {catalog.totalPages}</span>

              {catalog.page < catalog.totalPages && (
                <Link href={pageLink(catalog.page + 1)} className="button button-outline">
                  Next
                </Link>
              )}
            </nav>
          )}
        </>
      )}
    </main>
  );
}
