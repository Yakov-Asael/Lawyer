import { describe, expect, it } from "vitest";
import { practiceArea, practicePages, type PracticePage } from "@content/data";
import { practiceAreaLinks, practiceCrumbs } from "./practice-pages";

const family = practicePages.find((p) => p.id === "family")!;
const notary: PracticePage = { ...family, id: "notary", path: "/notary" };

describe("practiceCrumbs", () => {
  it("ends with the page itself", () => {
    const crumbs = practiceCrumbs(family, practiceArea("family"));
    expect(crumbs.map((c) => c.href)).toEqual(["/", "/#areas", "/family-law"]);
  });
});

describe("practiceAreaLinks", () => {
  it("lists only published pages, in the home page's order", () => {
    expect(practiceAreaLinks([notary, family]).map((l) => l.href)).toEqual(["/family-law", "/notary"]);
  });
});
