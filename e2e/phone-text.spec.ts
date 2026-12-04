import { expect, test } from "./fixtures";

/** The office number as visible text (owner choice B + C, 2026-12-04): visit, footer, wide header, dock. */

const PHONE = "052-252-1127";
const TEL = "tel:+972522521127";

test("visit and footer show the number as a tel: link, digits left-to-right", async ({ page }) => {
  await page.goto("/");
  for (const scope of [page.getByTestId("visit-phone"), page.getByRole("contentinfo").locator("p").filter({ hasText: PHONE })]) {
    const link = scope.getByRole("link", { name: PHONE, exact: true });
    await expect(link).toHaveAttribute("href", TEL);
    await expect(link.locator('[dir="ltr"]')).toHaveText(PHONE);
  }
});

test("footer number: a 44px tap area", async ({ page }) => {
  await page.goto("/");
  const box = (await page.getByRole("contentinfo").getByRole("link", { name: PHONE, exact: true }).boundingBox())!;
  expect(box.height).toBeGreaterThanOrEqual(44);
});

test("wide screens: the header shows the number; phones: it is hidden there", async ({ page, isMobile }) => {
  await page.goto("/");
  const link = page.getByRole("banner").getByRole("link", { name: PHONE, exact: true });
  if (isMobile) await expect(link).toBeHidden();
  else await expect(link).toHaveAttribute("href", TEL);
  if (!isMobile) await expect(link).toBeVisible();
});

test("the legal header shows it too on wide screens", async ({ page, isMobile }) => {
  test.skip(isMobile, "wide screens only");
  await page.goto("/terms");
  await expect(page.getByRole("banner").getByRole("link", { name: PHONE, exact: true })).toBeVisible();
});

test.describe("dock", () => {
  test("phones: the call button shows the number and keeps its accessible name", async ({ page, isMobile }) => {
    test.skip(!isMobile, "the dock is for phones");
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 1600));
    const call = page.getByRole("navigation", { name: "יצירת קשר מהירה" }).getByRole("link", { name: `חיוג ל-${PHONE}` });
    await expect(call).toBeVisible();
    expect(await call.innerText()).toBe(PHONE);
    expect(await call.evaluate((a) => a.scrollWidth <= a.clientWidth)).toBe(true);
  });

  for (const width of [320, 359]) test(`under 360px (${width}) it falls back to the word, without overflow`, async ({ page, isMobile }) => {
    test.skip(!isMobile, "the dock is for phones");
    await page.setViewportSize({ width, height: 640 });
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 1600));
    const call = page.getByRole("navigation", { name: "יצירת קשר מהירה" }).getByRole("link", { name: `חיוג ל-${PHONE}` });
    expect(await call.innerText()).toBe("חיוג");
    expect(await call.evaluate((a) => a.scrollWidth <= a.clientWidth)).toBe(true);
  });
});
