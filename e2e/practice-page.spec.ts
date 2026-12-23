import { expect, test } from "./fixtures";

/** Spec 22: a practice-area page (family law, a draft built on previews). */

test("family-law page: one H1, crumbs, topic on WhatsApp, structured data", async ({ page }) => {
  await page.goto("/family-law");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText("דיני משפחה וירושה בחדרה");

  const crumbs = page.getByRole("navigation", { name: "פירורי לחם" });
  await expect(crumbs.locator('[aria-current="page"]')).toHaveText("דיני משפחה וירושה");

  const hero = page.locator("section[aria-labelledby=hero-title]");
  const wa = hero.getByRole("link", { name: "צרו קשר בוואטסאפ" }).filter({ visible: true });
  await expect(wa).toHaveCount(1);
  expect(decodeURIComponent((await wa.getAttribute("href"))!)).toContain("בנושא דיני משפחה וירושה");
  await expect(hero.getByRole("link", { name: "חיוג ל-052-252-1127" }).filter({ visible: true })).toHaveAttribute(
    "href",
    "tel:+972522521127",
  );

  const types = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((s) => s.flatMap((el) => [JSON.parse(el.textContent!)].flat().map((d) => d["@type"])));
  expect(types).toEqual(expect.arrayContaining(["BreadcrumbList", "Service", "FAQPage"]));
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/family-law$/);
});

test("phones: the hero contact pair is two icons side by side", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone layout");
  await page.goto("/family-law");
  const boxes = await page
    .locator("section[aria-labelledby=hero-title] a")
    .filter({ visible: true })
    .filter({ has: page.locator("svg") })
    .evaluateAll((links) => links.map((a) => a.getBoundingClientRect()).map((r) => ({ top: r.top, w: r.width })));
  expect(boxes).toHaveLength(2);
  expect(Math.abs(boxes[0]!.top - boxes[1]!.top)).toBeLessThan(1);
  for (const b of boxes) expect(b.w).toBeLessThanOrEqual(56);
});

test("home page links to the published page", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('#areas a[href="/family-law"]')).toHaveCount(1);
});
