import type { Office } from "@content/data";

/**
 * JSON-LD for the office (spec 16): a LegalService with Yossi as its founder.
 * Name, address and phone come straight from `office`, so they always match the visible NAP and the
 * Google Business Profile. No AggregateRating: the reviews are self-curated (Google disallows self-serving markup).
 * Hours come from the structured `office.openingHours`, never parsed from the visible sentence.
 * hasMap and sameAs point to the verified Google Business Profile; geo is added once the pin's coordinates are known.
 */
export function officeJsonLd(office: Office, opts: { url: string; image: string; description: string }) {
  const id = (fragment: string) => `${opts.url}#${fragment}`;
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": id("office"),
    name: office.name,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    telephone: office.phoneE164,
    email: office.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.address,
      addressLocality: office.city,
      addressCountry: "IL",
    },
    ...(office.openingHours && {
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: office.openingHours.days,
        opens: office.openingHours.opens,
        closes: office.openingHours.closes,
      },
    }),
    ...(office.googleProfile && { hasMap: office.googleProfile.url, sameAs: [office.googleProfile.url] }),
    ...(office.googleProfile?.geo && { geo: { "@type": "GeoCoordinates", ...office.googleProfile.geo } }),
    areaServed: { "@type": "City", name: office.city },
    knowsLanguage: "he",
    founder: {
      "@type": "Person",
      "@id": id("founder"),
      name: office.shortName,
      jobTitle: office.title,
      telephone: office.phoneE164,
      worksFor: { "@id": id("office") },
    },
  };
}

/** Serialises JSON-LD for an inline <script>; "<" is escaped so content can never close the tag. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** BreadcrumbList for an inner page (spec 22): each crumb with its absolute URL, the last one the page itself. */
export function breadcrumbJsonLd(crumbs: readonly { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, name: crumb.name, item: crumb.url })),
  };
}

/**
 * A practice area as a Service (spec 22), provided by the office node on the home page (`<home>#office`), so Google
 * ties the page to the same LegalService instead of a second, unlinked business.
 */
export function serviceJsonLd(opts: { name: string; description: string; url: string; homeUrl: string; city: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: opts.name,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    areaServed: { "@type": "City", name: opts.city },
    provider: { "@id": `${opts.homeUrl}#office` },
  };
}
