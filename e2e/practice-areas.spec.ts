import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

/** Spec 06: practice areas as stacked court files. */

const FILES = "#areas article[data-file]";
const AREAS = [
  { tab: "דיני משפחה וירושה", topic: "דיני משפחה וירושה", cta: "צרו קשר עם משרדנו בוואטסאפ" },
  { tab: "מקרקעין ונדל״ן", topic: "מקרקעין ונדל״ן", cta: "צרו קשר עם משרדנו בוואטסאפ" },
  { tab: "נזיקין וביטוח", topic: "נזיקין וביטוח", cta: "צרו קשר עם משרדנו בוואטסאפ" },
  { tab: "משפט אזרחי ומסחרי", topic: "משפט אזרחי ומסחרי", cta: "צרו קשר עם משרדנו בוואטסאפ" },
  { tab: "נוטריון", topic: "שירותי נוטריון", cta: "צרו קשר עם משרדנו בוואטסאפ" },
];

/** Scroll so file `index` (in flow order) has just reached the stick line at 128px. */
async function arriveAt(page: Page, index: number) {
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.evaluate((i) => {
    const file = document.querySelectorAll("#areas article[data-file]")[i]!;
    const stick = parseFloat(getComputedStyle(file).top);
    window.scrollTo({ top: file.getBoundingClientRect().top + window.scrollY - stick, behavior: "instant" });
  }, index);
  await page.waitForTimeout(400);
}

const geometry = (page: Page) =>
  page.locator(FILES).evaluateAll((files) =>
    files.map((f) => {
      const [tab, body] = [f.children[0]!, f.children[1]!].map((el) => el.getBoundingClientRect());
      return { tab: { top: tab!.top, bottom: tab!.bottom, right: tab!.right }, body: { top: body!.top, left: body!.left, right: body!.right } };
    }),
  );

test("five files in order, each an article with an h3 and a content-driven service list", async ({ page }) => {
  await page.goto("/");
  const files = page.locator(FILES);
  await expect(files).toHaveCount(5);
  for (const [i, area] of AREAS.entries()) {
    const file = files.nth(i);
    await expect(file.locator("> div").first()).toHaveText(area.tab);
    await expect(file.getByRole("heading", { level: 3 })).toHaveCount(1);
    await expect(file.locator("ul > li")).not.toHaveCount(0);
  }
  await expect(files.first().locator("ul > li")).toHaveText([
    "גירושין וחלוקת רכוש",
    "מחלוקות בין בני משפחה",
    "צוואות, ירושות ועיזבונות",
    "צווי ירושה",
    "צווי הורות פסיקתיים",
    "הסכמי ממון",
    "ידועים בציבור",
  ]);
  // Yossi, 2026-11-29: wills and prenups added, the true copy removed; the enduring power of attorney is named in
  // the hero only.
  await expect(files.last().locator("ul > li")).toHaveText(["אימות חתימה", "תרגום נוטריוני", "ייפוי כוח נוטריוני", "צוואות", "הסכמי ממון"]);
});

test("each CTA opens WhatsApp with its own topic", async ({ page }) => {
  await page.goto("/");
  for (const [i, area] of AREAS.entries()) {
    const cta = page.locator(FILES).nth(i).getByRole("link", { name: area.cta });
    const url = new URL((await cta.getAttribute("href"))!);
    expect(url.origin + url.pathname).toBe("https://wa.me/972522521127");
    expect(url.searchParams.get("text")).toBe(`שלום עו״ד שוקרון כהן, אשמח להתייעץ בנושא ${area.topic}.`);
    await expect(cta).toHaveAttribute("target", "_blank");
    await expect(cta.locator("svg")).toHaveCount(1); // the WhatsApp icon, like every other "צרו קשר" (audit #20)
  }
});

test("tab and body touch with no gap; tab edge flush with the body's start edge", async ({ page }) => {
  await page.goto("/");
  for (const g of await geometry(page)) {
    expect(Math.abs(g.body.top - g.tab.bottom)).toBeLessThanOrEqual(1); // 1px overlap by design (-1px margin)
    expect(g.body.top).toBeLessThanOrEqual(g.tab.bottom);
    expect(Math.abs(g.tab.right - g.body.right)).toBeLessThanOrEqual(0.5); // RTL: start edge is the right edge
  }
});

test("every earlier tab stays in view, one tab apart, labels readable (binder, 2026-11-29)", async ({ page }) => {
  await page.goto("/");
  await arriveAt(page, 4);

  const g = await geometry(page);
  expect(g.map((f) => Math.round(f.tab.top))).toEqual([128, 172, 216, 260, 304]);
  for (const [i, area] of AREAS.entries()) {
    const box = (await page.locator(FILES).nth(i).locator("> div").first().boundingBox())!;
    const hit = await page.evaluate(
      ([x, y]) => document.elementFromPoint(x!, y!)?.textContent ?? "",
      [box.x + box.width / 2, box.y + box.height / 2],
    );
    expect(hit).toContain(area.tab);
  }
  // Same left and right edges for every body (no scaling).
  const lefts = new Set(g.map((f) => Math.round(f.body.left)));
  const rights = new Set(g.map((f) => Math.round(f.body.right)));
  expect(lefts.size).toBe(1);
  expect(rights.size).toBe(1);
  // Covered files dim, and every line under the next file is gone, so no text peeks beside a narrower tab; the current
  // file is untouched.
  const state = await page.locator(FILES).evaluateAll((files) =>
    files.map((f) => ({
      filter: (f as HTMLElement).style.filter,
      lines: [...f.querySelectorAll("[data-line]")].map((l) => getComputedStyle(l).opacity),
    })),
  );
  for (const covered of state.slice(0, 4)) {
    expect(covered.filter).toMatch(/brightness\(0\.\d+\)/);
    expect(new Set(covered.lines)).toEqual(new Set(["0"]));
  }
  expect(state[4]!.filter).toBe("");
  expect(new Set(state[4]!.lines)).toEqual(new Set(["1"]));
});

// Owner choice A (2026-12-04): mid-scroll a covered file kept an empty surface. Now its lines stay until the next
// file's edge reaches them: lines well above the edge are fully visible, lines at or under it are gone.
test("mid-scroll: the covered file keeps its lines until the next file reaches them, nothing peeks", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    const next = document.querySelectorAll("#areas article[data-file]")[1]!;
    const stick = parseFloat(getComputedStyle(next).top);
    const target = stick + (window.innerHeight - stick) * 0.45;
    window.scrollTo({ top: next.getBoundingClientRect().top + window.scrollY - target, behavior: "instant" });
  });
  await page.waitForTimeout(400);
  const lines = await page.locator(FILES).evaluateAll((files) => {
    const edge = files[1]!.getBoundingClientRect().top;
    return [...files[0]!.querySelectorAll("[data-line]")].map((l) => ({
      gap: edge - l.getBoundingClientRect().bottom,
      opacity: Number(getComputedStyle(l).opacity),
    }));
  });
  const clear = lines.filter((l) => l.gap >= 44);
  const under = lines.filter((l) => l.gap <= 8);
  expect(clear.length).toBeGreaterThanOrEqual(2); // heading and lead at least: no empty surface
  expect(under.length).toBeGreaterThan(0); // the "gone" check below must check something
  for (const l of clear) expect(l.opacity).toBe(1);
  for (const l of under) expect(l.opacity).toBe(0);
});

for (const mode of ["reduced motion", "stop animations"] as const) {
  test.describe(mode, () => {
    test.use(mode === "reduced motion" ? { reducedMotion: "reduce" } : {});
    // Audit 2026-12-02 #15: a covered file left an empty surface (~650px on phones). Motion off, the files follow one
    // another instead, each with its own tab, and nothing is covered or faded.
    test("files in flow, not stacked: no covered file, all content shown, no dimming", async ({ page }) => {
      if (mode === "stop animations") {
        await page.addInitScript(() => localStorage.setItem("shc-a11y", JSON.stringify({ size: 0, on: ["still"] })));
      }
      await page.goto("/");
      await arriveAt(page, 3);
      const state = await page.locator(FILES).evaluateAll((files) =>
        files.map((f) => ({
          position: getComputedStyle(f).position,
          fx: getComputedStyle(f).filter + getComputedStyle(f).transform,
          content: getComputedStyle(f.children[1]!.children[0]!).opacity,
        })),
      );
      expect(state.map((s) => s.position)).toEqual(Array(5).fill("static"));
      expect(state.every((s) => s.fx === "nonenone")).toBe(true);
      expect(state.map((s) => s.content)).toEqual(Array(5).fill("1"));
      const g = await geometry(page);
      for (const [i, f] of g.slice(1).entries()) expect(f.tab.top).toBeGreaterThan(g[i]!.body.top); // in order, no overlap
    });
  });
}

test("text on every file meets 4.5:1", async ({ page }) => {
  await page.goto("/");
  const ratios = await page.locator(FILES).evaluateAll((files) => {
    const ctx = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true })!;
    const rgb = (css: string) => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = css;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
      return [r!, g!, b!];
    };
    const lum = (c: number[]) => {
      const [r, g, b] = c.map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    };
    return files.flatMap((f) => {
      const body = f.children[1]!;
      const bg = lum(rgb(getComputedStyle(body).backgroundColor));
      return [...body.querySelectorAll("h3, p, li")].map((el) => {
        const fg = lum(rgb(getComputedStyle(el).color));
        return { text: el.textContent!.slice(0, 20), ratio: (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05) };
      });
    });
  });
  for (const r of ratios) expect(r.ratio, r.text).toBeGreaterThanOrEqual(4.5);
});

test("screenshots", async ({ page }, info) => {
  await page.goto("/");
  await page.locator("#areas").scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const s = document.querySelector("#areas")!;
    window.scrollTo({ top: s.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
  });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `test-results/screens/areas-head-${info.project.name}.png` });
  await arriveAt(page, 3);
  await page.screenshot({ path: `test-results/screens/areas-stack-${info.project.name}.png` });
});

test("a faded button of a covered file shows again on keyboard focus", async ({ page }) => {
  await page.goto("/");
  await arriveAt(page, 2);
  const cta = page.locator(FILES).first().locator('a[data-line][href*="wa.me"]');
  expect(await cta.evaluate((el) => getComputedStyle(el).opacity)).toBe("0");
  // Keyboard focus (focus-visible): focus the line before it, then Tab onto the button.
  await cta.evaluate((el) => (el.previousElementSibling as HTMLElement).setAttribute("tabindex", "-1"));
  await cta.evaluate((el) => (el.previousElementSibling as HTMLElement).focus());
  await page.keyboard.press("Tab");
  await expect(cta).toBeFocused();
  expect(await cta.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
});

// Owner, 2026-12-05: the last file slid up over the earlier tabs before the stack let go (files differ in height).
// Now the stack leaves as one binder: through the whole scroll, every tab that has reached the stack stays visible.
test("scrolling through the whole stack, no tab is ever covered", async ({ page }) => {
  await page.goto("/");
  const [top, height] = await page.locator("#areas").evaluate((e) => [e.getBoundingClientRect().top + window.scrollY, (e as HTMLElement).offsetHeight]);
  const covered: number[] = [];
  for (let y = top; y < top + height; y += 24) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), y);
    const lost = await page.locator(FILES).evaluateAll((files) => {
      const tabs = files.map((f) => f.children[0]!.getBoundingClientRect());
      return tabs.some((t, i) => {
        if (t.top < 0 || t.bottom > window.innerHeight) return false;
        if (!tabs.slice(i + 1).some((n) => n.top < t.top + 60)) return false; // nothing has reached it yet
        const hit = document.elementFromPoint(t.left + t.width * 0.75, t.top + t.height / 2);
        return !(hit && files[i]!.children[0]!.contains(hit));
      });
    });
    if (lost) covered.push(Math.round(y - top));
  }
  expect(covered).toEqual([]);
});

test("files are not dimmed while nothing covers them (the release pad does not count)", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    const first = document.querySelector("#areas article[data-file]")!;
    window.scrollTo({ top: first.getBoundingClientRect().top + window.scrollY - 400, behavior: "instant" });
  });
  await page.waitForTimeout(300);
  const filters = await page.locator(FILES).evaluateAll((files) => files.map((f) => (f as HTMLElement).style.filter));
  expect(filters).toEqual(Array(5).fill(""));
});
