# 06 Practice areas (stacked files)

## Purpose
Let the visitor find their topic in seconds and start a WhatsApp conversation already labeled with it.

## Content
`practiceAreas[5]`: tabLabel, headline, lead, services (3 to 6), whatsappTopic, ctaLabel. Order: family and inheritance,
real estate, torts and insurance, civil and commercial, notary.

## Layout
- Section head: eyebrow "תחומי עיסוק", H2 "חמישה תחומים, / עורך דין אחד.", intro paragraph.
- Five "court files", each = tab + body:
  - Tab: `display:flex; width:fit-content`, flush with the body's start edge, `margin-block-end:-1px` (no gap),
    top radius 14px, 14px / 700 / tracking .06em, small dot before the label.
  - Body: `radius-md` with the start-top corner square (where the tab sits), padding `clamp(28px, 4vw, 52px)`,
    min-height `clamp(340px, 44vh, 420px)`. ≥900px two columns: headline + lead + CTA / service list. Phones: one column.
- Colors per file: 1 `ink`, 2 `field`, 3 `paper`, 4 `ink`, 5 `brass` (text and CTA variant adapt: `brass` button on dark files,
  `ink` button on light files).

## Motion (signature)
- Binder (owner feedback, 2026-11-29; replaces the two-tab fold): file i is `position: sticky` at
  `128px + i * 44px` (`fileStickTop`), so each new file slides over the previous one one tab lower, and every earlier
  tab stays in view, like dividers in a binder. With all five arrived, tabs sit at 128, 172, 216, 260 and 304px.
- A covered file keeps its surface and tab; its body content fades out (`--covered`, `coverFade`: full by 40%
  overlap), so a narrower tab never shows the previous file's text beside it. It also dims
  (`brightness(1 - overlap * .25)`). No scaling: every file keeps the same width so edges and tabs stay aligned.

## Behavior
CTA → `waLink(whatsappTopic)`, e.g. "...אשמח להתייעץ בנושא דיני משפחה."

## Fallbacks
Reduced motion: no dimming (stacking remains, it is layout, not animation).
Phones: body top padding 52px so a covered file shows only a clean strip, not the top of its heading.

## Accessibility
Each file is an `<article>` with its headline as `<h3>`; service lists are `<ul>`.

## Implementation (built)
- `src/components/sections/PracticeAreas.tsx` (server) renders the head and the four `<article>` files;
  `FileStack.tsx` (client) only adds the dimming, from `overlapRatio()` (`src/lib/motion/progress.ts`, tested), on the
  shared frame loop. Stacking is pure CSS (`sticky`, `top: calc(84px + var(--i) * 44px)`).
- The last file is the end of the stack: it arrives at its 44px slot instead of sticking (no room left in its
  container). That moment is when all four tabs are stacked, and what the test measures.
- Colours per file are presentation in the component (`TONES`), not content. On the brass file the focus ring switches
  to ink, because brass-deep on brass is too faint.
- Section head copy lives in `content.areas`. A file whose services are unconfirmed can show `servicesNote` (a
  placeholder blocks a production build). All five lists were approved on 2026-11-24, so none shows a note. Up to 7
  services per file (family has 7 since the enduring power of attorney moved there from notary).

## Acceptance criteria
- [ ] Tab and body touch with zero gap (measured) at 1440 and 390; tab right edge equals body right edge.
- [ ] Each CTA opens WhatsApp with its own topic in the message.
- [ ] While scrolling the stack, every earlier tab stays visible, 44px apart from 128px, labels fully readable; covered content hidden.
- [ ] All five bodies share the same left and right edges while stacked (measured).
- [ ] Service lists come from content; no hardcoded items.

## Implementation update (2026-10-04, owner feedback)
- Five files (family, real estate, torts, civil and commercial, notary); colours ink, field, paper, ink, brass.
- Every file is `sticky top-[128px]`. `FileStack` folds the stack: the current file lifts `44px * foldProgress`
  as the next one arrives (`foldProgress` in `src/lib/motion/progress.ts`, over 220px), and a file two places back is
  hidden (`foldHidden`). With motion off there is no lift or dimming; covered files are hidden under the current one.

## Implementation update (2026-11-29, owner feedback)
- The two-tab fold is replaced by the binder above. `FileStack` no longer lifts or hides files; it only sets
  `--covered` and the dimming. With motion off there is no dimming, and (since 2026-12-04, below) no stacking.

## Implementation update (2026-12-04, audit 2026-12-02 #15)
- Motion off (reduced motion, or "stop animations"): the files are not sticky. They follow one another, each with its
  own tab, so a covered file never leaves an empty surface on screen (it did, ~650px on phones). Variant `still:`.

## Implementation update (2026-12-04, owner choice A)
- A covered file no longer empties early (it left a large empty surface mid-scroll). Each line of its body
  (`data-line`: heading, lead, button, service rows, note) stays fully visible until the next file's edge is 44px
  away, then fades over 36px and is gone 8px before the edge (`lineFade`). Nothing peeks out beside the next file's
  narrower tab. Dimming unchanged. Replaces `--covered` / `coverFade`.

## Implementation update (2026-12-05, owner)
- The stack leaves as one binder. Files differ in height and the last one has nothing below it to stick against, so it
  slid up over the earlier tabs before they let go. `stackRelease` gives every earlier file an invisible bottom pad (the
  next file pulls itself up by the same amount, so the flow is unchanged) that moves its release to the last file's
  arrival; a spacer adds room under the last file only when an earlier one is the tallest.
