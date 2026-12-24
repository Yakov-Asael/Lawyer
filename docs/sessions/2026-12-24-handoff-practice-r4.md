# Handoff 2026-12-24: practice-area pages, round 4 build

## State
- `integration` has `/family-law` as a **draft** (PRs 69, 70): spec 22, the draft rule (unapproved pages only on previews),
  SEO (Breadcrumb, Service to `#office`, FAQPage, sitemap), the home "לעמוד התחום" link, the dock reading "צרו קשר".
- Yakov reviewed it live and asked for a redesign. **Round 4, version A is approved (2026-12-24):**
  `design/prototype/practice-page.html`, screenshots in `design/approved/practice-page-r4-*.png`.
- `/cases` mockup (structure only): `design/prototype/inner-pages.html?p=cases`, approved 2026-12-22. Content waits on
  Yossi's four answers (spec 20). The Word document stays out of the repo.

## Next task: rebuild `/family-law` to round 4 A (branch `feat/practice-page-r4`, PR to integration)
Changes from the current build (`src/components/practice/*`, `src/app/(practice)/*`):
1. **Hero:** a dark ruled card like the home hero and LegalTitleCard (`on-dark bg-ink rounded-lg`, `Ruled`), text aligned
   to the start, the header inside it (reuse `LegalHeader`-style dark header with the home nav to `/#…`; drop the light
   `PracticeHeader`, `Brand tone="light"` and `MobileMenu tone="light"` if unused). Breadcrumbs on dark, kicker
   "תחומי עיסוק", H1 in one or two lines with "בחדרה" in brass, lead, contact pair `tone="dark"` (brass + ghost; icons
   only under 600px), byline as one small line: "**עו״ד יוסי שוקרון כהן** · מטפל בכל תיק באופן אישי · 23 שנות ניסיון"
   (keep "23 שנות ניסיון" unbroken). **No portrait.** `Seal variant="mark"` in the end-bottom corner at 25% opacity.
   Keep `aria-labelledby="hero-title"` so the dock waits.
2. **Services:** a grid of cards, 4 per row from 900px, 2 below. Each card: an icon tile (lucide icon, brass-deep on a
   brass tint), the service name (serif), and on desktop one sub-line. The icon draws itself when the card scrolls in
   (stroke-dashoffset with `pathLength=1`, CSS only, via the existing `Reveal`), with a small wiggle on hover;
   reduced motion and the "stop animations" setting show it drawn and still. Icons per service, in order:
   Scale, Users, ScrollText, Stamp, Baby, Handshake, HeartHandshake, ShieldCheck (icons map in content by service, or
   by an icon key next to each service: decide in the spec, keep copy in `/content`).
   **Sub-lines are a draft** (in the mockup, marked) and need Yossi; an approved page must not show a placeholder.
3. **Pull quote:** start-aligned with a brass rule on the start side.
4. **Process:** reuse the home `Process` section (spec 07) as is, same heading and track. Remove the page's own list.
5. FAQ and final CTA as now.
Update spec 22 (layout section) to match, then build. Tests: e2e `practice-page.spec.ts` (hero on dark, icons
side by side on phones), unit tests for any new helper.

## Rules reminder
Branch per task, PR to integration, 🟢 merges there without asking, main never automatic. Every PR ends with
"Verified by machine:" / "Not verified:". An independent reviewer subagent before reporting done.
