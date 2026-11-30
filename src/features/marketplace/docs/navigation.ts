// Marketplace's developer docs under /docs/marketplace (same structure as the other teams' docs).
export const docsBase = "/docs/marketplace";

export type DocPage = {
  slug: string;
  title: string;
  group: string;
  method?: string;
  path?: string;
};

export const docPages: DocPage[] = [
  { slug: "", title: "Overview", group: "Getting started" },
  { slug: "quick-start", title: "Quick start", group: "Getting started" },
  {
    slug: "catalog",
    title: "Catalog feed",
    group: "API reference",
    method: "GET",
    path: "/api/v1/marketplace/catalog/offers",
  },
  {
    slug: "offer",
    title: "Get an offer",
    group: "API reference",
    method: "GET",
    path: "/api/v1/marketplace/offers/{offerId}",
  },
  {
    slug: "product",
    title: "Get a product",
    group: "API reference",
    method: "GET",
    path: "/api/v1/marketplace/products/{productId}",
  },
  {
    slug: "seller-offers",
    title: "A seller's offers",
    group: "API reference",
    method: "GET",
    path: "/api/v1/marketplace/sellers/{sellerId}/offers",
  },
  {
    slug: "sales",
    title: "A shop's sales",
    group: "API reference",
    method: "GET",
    path: "/api/v1/marketplace/sellers/{sellerId}/sales",
  },
  { slug: "rules", title: "Listing rules", group: "Concepts" },
  { slug: "money", title: "Money and IDs", group: "Concepts" },
  { slug: "teams", title: "Team responsibilities", group: "Integration" },
  { slug: "errors", title: "Errors", group: "Reference" },
  { slug: "openapi", title: "OpenAPI", group: "Reference" },
];
