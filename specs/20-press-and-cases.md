# 20 Selected cases page (`/cases`)

Updated 2026-12-22. Replaces the phase-2 "press and cases" draft: press items are dropped for now, and content lives
in the content module, not in an admin (spec 19 is deferred).

## Purpose
Show, with restraint, cases the office handled in court: the matter, what the court decided, and the result. It
builds trust for a visitor who wants to see real work, without promising an outcome (Israel Bar advertising rules).

Approved mockup: `design/prototype/inner-pages.html?p=cases` and the Claude Design canvas "מוקאפ: עמוד תחום ופסקי דין"
(2026-12-22).

## Route and entry
`/cases` ("פסקי דין נבחרים"). A link in the header navigation and the footer, and from each practice-area page that
has cases (spec 22). Hidden entirely (no route, no links) while it has no approved case.

## Source and privacy
- Source: Yossi's document of 19 cases. **The document is not in the repository**, which is public. Only the text
  Yossi approves for publication goes into `content/cases.ts`.
- Blocked on four answers from Yossi (his status page, station "פסקי דין"):
  1. Family and inheritance cases (3): keep, blur or drop.
  2. Identifying cases: client consent, or blur or drop.
  3. Borderline wording ("עשרות תיקים בפשרה", "הסכום הגבוה ביותר"): drop both; decide on amounts in shekels.
  4. Areas not on the site (traffic, administrative, defamation): include or not.
- No party names, case numbers or identifying details. Family-court matters only if Yossi decides so in answer 1.

## Content (`content/cases.ts`, validated in `content/schema.ts`)
Per case: `id`, `area` (a practice-area id, or one of the extra groups Yossi approves in answer 4), `title`, `city`,
`court`, `year`, `outcome` (one sentence), `background`, `ruling`, `approved`.
Page copy (title, intro, disclaimer, labels) in `site.casesPage`.

## Layout
- Dark title card (as the legal pages): breadcrumbs, H1, intro, and the disclaimer
  "תוצאה בתיק אחד אינה מבטיחה תוצאה דומה בתיק אחר. כל מקרה נבחן לפי העובדות שלו."
- Filter chips by area with counts ("הכול" first), sticky under the top on scroll. Buttons with `aria-pressed`.
- Groups by area, each with its H2 and "לעמוד התחום" (when that page is published).
- A card per case: city · court · year, title (H3), outcome; "הרקע וההכרעה" opens the background and the ruling
  (native `<details>`).
- The disclaimer again after the last group, then the final CTA and the footer.
- Phones: one column, chips scroll sideways, the contact pair as icons (as spec 22).

## SEO
Title, description, canonical, `BreadcrumbList`. No `Review`, `AggregateRating` or `NewsArticle` markup.

## Acceptance criteria
- [ ] Only approved cases render; the page and its links disappear when none are approved.
- [ ] No text from the source document is committed beyond the approved cases.
- [ ] The disclaimer appears at the top and the bottom.
- [ ] Filtering works with keyboard and screen reader (`aria-pressed`), and without JS all cases show.
