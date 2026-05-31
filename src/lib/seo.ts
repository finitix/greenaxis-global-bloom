// Centralized SEO helpers
export const SITE_URL = "https://greenaxis-exports-forge.lovable.app";
export const SITE_NAME = "GreenAxis Exports";

export function abs(path: string) {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function slugify(s: string) {
  return (s || "")
    .toString()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: abs("/favicon.ico"),
  description:
    "Bulk plant supplier and exporter from Kadiyam, India — ornamental plants, palms, avenue trees, fruit plants and landscaping plants.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kadiyam",
    addressRegion: "Andhra Pradesh",
    addressCountry: "IN",
  },
  sameAs: [] as string[],
};

export const WEBSITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/products?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export const LOCAL_BUSINESS_JSONLD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  image: abs("/og-image.jpg"),
  url: SITE_URL,
  telephone: "+91",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kadiyam",
    addressRegion: "Andhra Pradesh",
    addressCountry: "IN",
  },
  areaServed: "IN",
  priceRange: "$$",
};
