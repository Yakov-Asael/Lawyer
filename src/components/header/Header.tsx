import { site } from "@content/data";
import { ContactButtons, HEADER_PHONE_CLASS, PhoneText } from "@/components/shared";
import { getApprovedReviews } from "@/lib/reviews";
import { Brand } from "./Brand";
import { MobileMenu } from "./MobileMenu";

/**
 * Site header (spec 02): sits over the hero card, not sticky.
 * Rendered before <main> so it keeps the banner landmark and the skip link jumps past it.
 * `innerPage` (practice-area pages, spec 22): the brand goes home and the section links lead to "/#section", as full
 * loads, since the home page sets its motion state before first paint.
 */
export function Header({ innerPage = false }: { innerPage?: boolean }) {
  return (
    <header className="on-dark absolute inset-x-inset top-inset z-10 flex items-center justify-between gap-6 px-gutter py-[22px]">
      <Brand href={innerPage ? "/" : undefined} />
      <nav aria-label={site.ui.navLabel} className="hidden items-center gap-[30px] text-[15px] nav:flex">
        {site.navigation.header.map((link) => (
          <a
            key={link.href}
            href={innerPage ? `/${link.href}` : link.href}
            className="inline-flex min-h-11 items-center text-on-dark-soft no-underline transition-colors duration-200 hover:text-on-dark"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="hidden items-center gap-4 nav:flex">
        <PhoneText className={HEADER_PHONE_CLASS} />
        <ContactButtons tone="dark" size="compact" iconOnly />
      </div>
      <MobileMenu hasReviews={getApprovedReviews().length > 0} linksToHome={innerPage} />
    </header>
  );
}
