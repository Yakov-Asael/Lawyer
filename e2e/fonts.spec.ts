import { expect, test } from "./fixtures";

/**
 * The Frank Ruhl Libre Latin face is trimmed (src/app/layout.tsx). Every non-Hebrew character set in the serif font,
 * on every page, must be in the trimmed set, or it would fall back to another font.
 */
const IN_SUBSET = (cp: number) =>
  (cp >= 0x20 && cp <= 0x7e) || [0xa0, 0xa9, 0xb7, 0xd7, 0x20aa].includes(cp) || (cp >= 0x2010 && cp <= 0x2027);

for (const path of ["/", "/terms", "/privacy-policy", "/accessibility-statement", "/review", "/no-such-page"]) {
  test(`serif text on ${path} stays inside the trimmed Latin face`, async ({ page }) => {
    await page.goto(path);
    const text = await page.evaluate(() => {
      const out: string[] = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const el = n.parentElement;
        if (el && /Frank/i.test(getComputedStyle(el).fontFamily.split(",")[0]!)) out.push(n.nodeValue ?? "");
      }
      return out.join("");
    });
    const missing = [...new Set(text)].filter((c) => {
      const cp = c.codePointAt(0)!;
      return !(cp >= 0x590 && cp <= 0x5ff) && !/\s/.test(c) && !IN_SUBSET(cp);
    });
    expect(missing).toEqual([]);
  });
}
