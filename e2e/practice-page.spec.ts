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

test("services: a card per service, each with its icon; the home process section is reused", async ({ page }) => {
  await page.goto("/family-law");
  const cards = page.locator("section[aria-labelledby=services-title] li");
  await expect(cards).toHaveCount(8);
  await expect(cards.locator("svg.icon-draw")).toHaveCount(8);
  await expect(page.getByRole("heading", { name: "שלושה צעדים, והראשון לוקח דקה." })).toBeVisible();
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("service icons are drawn and still", async ({ page }) => {
    await page.goto("/family-law");
    const offset = await page
      .locator("svg.icon-draw")
      .first()
      .evaluate((svg) => getComputedStyle(svg.firstElementChild!).strokeDashoffset);
    expect(parseFloat(offset)).toBe(0);
  });
});

test("with motion, each icon stroke draws in and ends fully drawn", async ({ page }) => {
  await page.goto("/family-law");
  const first = page.locator("svg.icon-draw").first();
  await first.scrollIntoViewIfNeeded();
  await expect(first.locator("[pathLength='1']").first()).toBeAttached();
  await expect
    .poll(() => first.evaluate((svg) => parseFloat(getComputedStyle(svg.querySelector("[pathLength]")!).strokeDashoffset)), {
      timeout: 4000,
    })
    .toBe(0);
});
