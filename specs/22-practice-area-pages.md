# 22 Practice-area pages

## Purpose
One page per practice area, so each area can rank for its own local search ("עורך דין גירושין חדרה",
"נוטריון חדרה") instead of one URL ranking for everything. The visitor who lands there sees their topic, sees that
Yossi handles it personally, and starts a WhatsApp chat already labeled with the area.

Approved mockup: variant C (editorial), round 3, `design/prototype/inner-pages.html` and the Claude Design canvas
"מוקאפ: עמוד תחום ופסקי דין" (Yakov and Yossi, 2026-12-22).

## Routes
| Area id | Path |
|---|---|
| family | `/family-law` |
| real-estate | `/real-estate` |
| torts | `/torts` |
| civil | `/civil-law` |
| notary | `/notary` |

English, short, no city in the path (decided 2026-12-14). "בחדרה" goes in the title and the H1.

## Content (`content/practice-pages.ts`, validated in `content/schema.ts`)
Per page, keyed by the area id:
- `path` (pinned per area to the routes table, `PRACTICE_PATHS`), `metaTitle`, `metaDescription` (≤155 characters).
- `h1` as two parts: the area name and the city phrase (the second part is set in brass-deep).
- `lead`: one or two sentences.
- `services`: the cards, each `{ name, icon, detail? }`. They must include every service of the area on the home page (family adds "ייפוי כוח מתמשך"). Detail lines are drafts until Yossi approves.
- `pullQuote`: optional, one sentence in the office's voice.
- `faq`: 3 to 5 items for this area. An answer still marked `[placeholder...]` is left out of production, as on the
  home page (spec 10).
- `approved`: Yossi has approved the page's copy.

Shared copy (byline, section headings, "all cases" link, disclaimer) lives in `site.practicePage`. Office data,
the process steps and the WhatsApp topic come from the existing content; nothing is copied.

**Draft rule.** A page with `approved: false` is built on previews (integration and deploy previews) so Yossi can
read it, and is left out of a production build: no route, no sitemap entry, no link from the home page or the side
list. A release to `main` never waits on an unapproved page.

## Layout (round 4, version A, approved 2026-12-24: `design/prototype/practice-page.html`)
Replaces the editorial round (variant C) after Yakov reviewed it live: too much empty space, a long list, a long column.
1. **Hero card**, dark and ruled like the home hero: the header sits over its top (brand, the home navigation to
   `/#…`, the contact pair; the burger below 1000px). Text at the reading start: breadcrumbs, the eyebrow
   "תחומי עיסוק", H1 ("בחדרה" in brass), lead, the contact pair (brass + ghost; below 600px two round icons side by
   side, named by `aria-label`), and one small line "**עו״ד יוסי שוקרון כהן** · מטפל בכל תיק באופן אישי · 23 שנות
   ניסיון". No portrait: the seal mark rests in the end-bottom corner at 25%.
2. **"במה אפשר לעזור"**: a grid of service cards, four a row from 900px, two below. A card: icon tile (lucide,
   brass-deep on a brass tint), the name, and from 600px one detail line. The icon draws itself as the card is
   revealed and turns slightly on hover (CSS only); with motion off it is drawn and still.
3. The pull quote, at the start with a brass rule.
4. **"איך זה עובד"**: the home page's process section (spec 07), reused as is.
   Related cases ("פסקי דין ב…", up to 3 cards and "לכל פסקי הדין") come before the FAQ once the area has approved
   cases (spec 20); until then the block is absent. Its design follows the `/cases` cards.
5. FAQ (native `<details>`, the first open), then the published area pages as pills, the current one marked (once there are two or more), the
   final CTA (spec 12, with the area's WhatsApp topic) and the footer.
6. The phone dock (spec 14) appears once the hero card has scrolled away.

## Behavior and motion
- WhatsApp opens with the area's topic (`waLink(area.whatsappTopic)`), here and in the final CTA.
- No scroll-driven signature moment on these pages: they are reading pages. Hover and focus states as everywhere.

## SEO
- `metadata`: title `metaTitle`, description, canonical = the page path, Open Graph = `baseOpenGraph` (share image) plus the page's title and URL.
- JSON-LD: `BreadcrumbList`, `Service` (`serviceType` = the area, `provider` = `{ "@id": "<home>#office" }`,
  `areaServed` = the office city), and `FAQPage` built from exactly the FAQ items on the page.
- Every approved page in `sitemap.xml` (priority 0.8, monthly).
- One H1 per page.

## Links in
- Home page, practice-area files (spec 06): each file gets a text link "לעמוד התחום" next to its CTA, only when the
  page is published. The home page does not otherwise change.
- Footer: unchanged in this spec.

## Accessibility
- Breadcrumbs: `<nav aria-label="פירורי לחם">` with an ordered list; the current page has `aria-current="page"`.
- Icon-only buttons carry their full name ("צרו קשר בוואטסאפ", "חיוג ל-052-252-1127").
- Contrast as the site: brass-deep for accent text on light grounds.

## Out of scope
Copy for the other four areas (written per page, each its own PR), service-area towns (Yossi has not approved a
list; keep "המשרד מלווה לקוחות גם מחוץ לחדרה"), the cases page itself (spec 20).

## Acceptance criteria
- [ ] `/family-law` renders at 1440 and 390 and matches the approved mockup.
- [ ] Unapproved pages are absent from a production build (route, sitemap, home link); present on previews.
- [ ] WhatsApp links carry the area's topic; the call link is `tel:+972522521127`.
- [ ] Title, description ≤155, canonical, BreadcrumbList, Service and FAQPage JSON-LD present and valid.
- [ ] Keyboard: every link and summary reachable with a visible focus ring; no console errors or hydration warnings.
