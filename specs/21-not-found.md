# 21 Not found (404)

## Purpose
A visitor who lands on a broken or old link should still feel they are on the office's site, and reach the home page,
a section, or the office in one tap. Replaces the Next.js default (English, unbranded) found in the 2026-12-02 audit.

## Content
`site.notFound` (content contract): `metaTitle`, `kicker` ("שגיאה 404"), `title`, `body`, `homeLabel`, `linksLabel`.
Section links reuse `navigation.menu` (hrefs prefixed with `/`). Contact pair: `ContactButtons` (shared, spec 01).

## Layout
The legal template (specs 16, 17): slim `LegalHeader`, dark `LegalTitleCard` (kicker, title, body, actions), then a
light row of section links. Footer, dock and accessibility menu come from the root layout as on every page.
- Actions: brass "לעמוד הראשי" (full load to `/`) + the contact pair on dark (WhatsApp + call).
- Section links: a wrapped list of pill links on the page ground, under a small eyebrow label.

## Behavior and motion
Static, like the legal pages: no intro curtain, no scroll animation. Links to `/#section` are full loads, so the home
page sets its motion state before first paint (same reason as the legal back link).

## Accessibility
One `h1` (the title). The links list is a `nav` with an accessible name (`linksLabel`). HTTP status stays 404.
`noindex` comes from Next.js on every 404 (one tag; the page adds none).
