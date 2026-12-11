import { apiFetch } from "./api";

export type SalonService = {
  id: string;
  serviceName: string;
  category: string;
  description: string;
  price: number;
  duration: number;
  image: string;
};

export type Catalog = {
  services: SalonService[];
  categories: string[];
  total: number;
  page: number;
  totalPages: number;
};

export type CatalogFilters = {
  q?: string;
  category?: string;
  sort?: string;
  page?: string;
  limit?: string;
};

function queryString(filters: CatalogFilters) {
  const search = new URLSearchParams();

  for (const [name, value] of Object.entries(filters)) {
    if (value) search.set(name, value);
  }

  const query = search.toString();
  return query ? "?" + query : "";
}

export function catalogPath(filters: CatalogFilters = {}) {
  return "/services" + queryString(filters);
}

export async function getCatalog(filters: CatalogFilters = {}): Promise<Catalog | null> {
  try {
    const response = await apiFetch("/api/services" + queryString(filters));
    if (!response.ok) return null;

    return (await response.json()) as Catalog;
  } catch {
    return null;
  }
}

const priceFormatter = new Intl.NumberFormat("en-BD", {
  style: "currency",
  currency: "BDT",
  currencyDisplay: "narrowSymbol",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function formatPrice(price: number) {
  return priceFormatter.format(price);
}

export function serviceImage(image: string) {
  if (/^\/catalog\/[a-z-]+\.jpg$/.test(image) || image.startsWith("https://i.ibb.co/")) {
    return image;
  }

  return "/catalog/studio.jpg";
}
