import { expect, test } from "./fixtures";

/** Spec 21: the branded 404. */

test("an unknown path answers 404 with the branded Hebrew page", async ({ page }) => {
  const response = await page.goto("/some/old-link");
  expect(response!.status()).toBe(404);
  await expect(page).toHaveTitle("הדף לא נמצא | עו״ד יוסי שוקרון כהן");
  await expect(page.locator("meta[name=robots]")).toHaveCount(1);
  await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", /noindex/);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("h1")).toHaveText("הדף שחיפשתם לא נמצא.");
  await expect(page.locator("main#content")).toHaveCount(1);
});

test("a way home, the section links and the contact pair", async ({ page }) => {
  await page.goto("/some/old-link");
  const main = page.locator("main");
  await expect(main.getByRole("link", { name: "לעמוד הראשי" })).toHaveAttribute("href", "/");
  const sections = main.getByRole("navigation", { name: "נושאים באתר" }).getByRole("link");
  const hrefs = await sections.evaluateAll((links) => links.map((a) => a.getAttribute("href")));
  expect(hrefs.length).toBeGreaterThanOrEqual(4);
  for (const href of hrefs) expect(href).toMatch(/^\/#[a-z]+$/);
  await expect(main.getByRole("link", { name: "וואטסאפ" })).toHaveAttribute("href", /^https:\/\/wa\.me\/972522521127/);
  await expect(main.getByRole("link", { name: "חיוג ל-052-252-1127" })).toHaveAttribute("href", "tel:+972522521127");
});

test("section links are outlined pills, not bare text", async ({ page }) => {
  await page.goto("/some/old-link");
  const border = await page
    .getByRole("navigation", { name: "נושאים באתר" })
    .getByRole("link")
    .first()
    .evaluate((a) => getComputedStyle(a).borderTopColor);
  expect(border).not.toBe("rgba(0, 0, 0, 0)");
});
