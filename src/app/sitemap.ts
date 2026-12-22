import type { MetadataRoute } from "next";
import { isProductionBuild, LEGAL_PATHS, legalPages, practicePages, publishedPracticePages } from "@content";
import { absoluteUrl } from "@/lib/site-url";

/** sitemap.xml (spec 16): the landing page, every published practice-area page (spec 22) and the legal pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    ...publishedPracticePages(practicePages, isProductionBuild).map((page) => ({
      url: absoluteUrl(page.path),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...legalPages.map((page) => ({
      url: absoluteUrl(LEGAL_PATHS[page.slug]),
      lastModified: page.updatedAt,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
