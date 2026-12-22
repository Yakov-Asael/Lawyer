import { site, type PracticeArea, type PracticeAreaId, type PracticePage } from "@content/data";

/** Breadcrumbs of a practice-area page (spec 22): home, the areas section on the home page, the page itself. */
export function practiceCrumbs(page: PracticePage, area: PracticeArea) {
  const copy = site.practicePage;
  return [
    { name: copy.homeCrumb, href: "/" },
    { name: copy.areasCrumb, href: "/#areas" },
    { name: area.tabLabel, href: page.path },
  ];
}

/** The published pages as links, in the home page's area order, named by their tab label. */
export function practiceAreaLinks(pages: readonly PracticePage[]): { id: PracticeAreaId; label: string; href: string }[] {
  return site.practiceAreas.flatMap((area) => {
    const page = pages.find((p) => p.id === area.id);
    return page ? [{ id: area.id, label: area.tabLabel, href: page.path }] : [];
  });
}
