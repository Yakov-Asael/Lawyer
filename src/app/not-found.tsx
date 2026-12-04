import type { Metadata } from "next";
import { site } from "@content/data";
import { LegalHeader } from "@/components/legal/LegalHeader";
import { LegalTitleCard } from "@/components/legal/LegalTitleCard";
import { Eyebrow } from "@/components/shared";
import { ButtonLink } from "@/components/ui/button";
import { menuLinks } from "@/lib/navigation";
import { getApprovedReviews } from "@/lib/reviews";

const copy = site.notFound;

/** Next.js adds `noindex` to every 404 itself, so no robots field here (it would print a second tag). */
export const metadata: Metadata = { title: copy.metaTitle };

/**
 * Branded 404 (spec 21), on the legal template: a way home and the section links (the contact pair is in
 * the header and the dock). Links to the
 * home page are full loads, like the legal back link: the home page sets its motion state before first paint.
 */
export default function NotFound() {
  return (
    <>
      <LegalHeader />
      <main id="content" tabIndex={-1} className="page-frame">
        <LegalTitleCard
          kicker={copy.kicker}
          title={copy.title}
          intro={copy.body}
          // The contact pair is already in the header (wide screens) and the dock (phones).
          actions={
            <ButtonLink href="/" variant="brass">
              {copy.homeLabel}
            </ButtonLink>
          }
        />
        <nav
          aria-labelledby="not-found-links"
          className="mx-auto max-w-content px-gutter pt-[clamp(36px,6vw,72px)] pb-[clamp(60px,9vw,120px)]"
        >
          <Eyebrow id="not-found-links">{copy.linksLabel}</Eyebrow>
          <ul className="mt-5 flex flex-wrap gap-3">
            {menuLinks(site.navigation.menu, getApprovedReviews().length > 0).map((link) => (
              <li key={link.href}>
                <ButtonLink href={`/${link.href}`} variant="line">
                  {link.label}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </>
  );
}
