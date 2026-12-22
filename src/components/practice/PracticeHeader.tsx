import { site } from "@content/data";
import { Brand } from "@/components/header/Brand";
import { MobileMenu } from "@/components/header/MobileMenu";
import { ContactButtons, PhoneText } from "@/components/shared";
import { getApprovedReviews } from "@/lib/reviews";

/**
 * Light header for the inner pages (spec 22): brand, the home navigation (full loads to "/#section"; the home page
 * sets its motion state before first paint), the contact pair on wide screens, the burger menu below 1000px.
 */
export function PracticeHeader() {
  return (
    <header className="flex items-center justify-between gap-6 px-gutter py-[22px]">
      <Brand href="/" tone="light" />
      <nav aria-label={site.ui.navLabel} className="hidden items-center gap-[30px] text-[15px] nav:flex">
        {site.navigation.header.map((link) => (
          <a
            key={link.href}
            href={`/${link.href}`}
            className="inline-flex min-h-11 items-center text-muted no-underline transition-colors duration-200 hover:text-ink"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="hidden items-center gap-4 nav:flex">
        <PhoneText className="inline-flex min-h-11 items-center text-[15px] font-bold tracking-[0.03em] text-ink no-underline transition-colors duration-200 hover:text-brass-deep" />
        <ContactButtons tone="light" size="compact" iconOnly />
      </div>
      <MobileMenu hasReviews={getApprovedReviews().length > 0} tone="light" linksToHome />
    </header>
  );
}
