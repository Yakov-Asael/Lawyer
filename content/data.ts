import { practicePagesContent } from "./practice-pages";
import type { PracticeArea, PracticeAreaId, PracticePage, Site } from "./schema";
import { siteContent } from "./site";

/**
 * The site content for components and client code, without Zod.
 *
 * Validation runs once, on the server, in ./index.ts (imported by the root layout), so a malformed field still fails
 * the build. The contract has no transforms (copy is checked for surrounding whitespace, not trimmed), so the parsed
 * value equals this raw object; content.test.ts asserts it. Importing "@content" from a client component would ship
 * the whole validator to every visitor: use this module there instead.
 */
export const site = siteContent as unknown as Site;

export type * from "./schema";
export { isPracticeAreaId, PLACEHOLDER_PATTERN, PRACTICE_AREA_IDS } from "./ids";

/** True for a production deploy (Netlify CONTEXT=production); previews and dev are not. */
export const isProductionBuild = process.env.CONTEXT === "production";

/** A practice area by id. The contract guarantees all four exist, so a miss is a programming error. */
export function practiceArea(id: PracticeAreaId): PracticeArea {
  const area = site.practiceAreas.find((a) => a.id === id);
  if (!area) throw new Error(`Unknown practice area: ${id}`);
  return area;
}

/** Every practice-area page, drafts included (validated in ./index.ts like the rest). */
export const practicePages = practicePagesContent as unknown as readonly PracticePage[];

/**
 * The practice-area pages a build publishes (spec 22): all of them on previews, only approved ones in production.
 * Routes, the sitemap and every link to a page read this list, so an unapproved page leaves no trace in production.
 */
export function publishedPracticePages(pages: readonly PracticePage[], production: boolean): PracticePage[] {
  return pages.filter((page) => !production || page.approved);
}

/** This build's published page for an area, if any. */
export function practicePageFor(id: PracticeAreaId): PracticePage | undefined {
  return publishedPracticePages(practicePages, isProductionBuild).find((page) => page.id === id);
}
