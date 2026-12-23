import { describe, expect, it } from "vitest";
import { practicePages, publishedPracticePages, PracticePage, site } from "@content";
import { practicePagesContent } from "./practice-pages";

const draft = { ...practicePages[0]!, approved: false };
const approved = { ...practicePages[0]!, id: "notary" as const, path: "/notary", approved: true };

describe("practice pages (spec 22)", () => {
  it("validates every page", () => {
    for (const page of practicePagesContent) expect(() => PracticePage.parse(page)).not.toThrow();
  });

  it("publishes drafts on previews and only approved pages in production", () => {
    expect(publishedPracticePages([draft, approved], false)).toHaveLength(2);
    expect(publishedPracticePages([draft, approved], true).map((p) => p.path)).toEqual(["/notary"]);
  });

  it("belongs to an area on the home page", () => {
    const ids = site.practiceAreas.map((a) => a.id);
    for (const page of practicePages) expect(ids).toContain(page.id);
  });

  it("rejects a meta description over 155 characters", () => {
    expect(() => PracticePage.parse({ ...draft, metaDescription: "א".repeat(156) })).toThrow();
  });
});
