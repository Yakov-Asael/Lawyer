import type { Metadata } from "next";
import { site } from "@content/data";

/**
 * The site-wide Open Graph fields (spec 16). Next.js replaces a nested metadata object instead of merging it, so a
 * page that sets its own openGraph spreads this first, or it loses the share image.
 */
export const baseOpenGraph = {
  type: "website",
  locale: "he_IL",
  siteName: site.office.name,
  images: [{ url: "/og.png", width: 1200, height: 630, alt: site.seo.ogImageAlt }],
} satisfies Metadata["openGraph"];
