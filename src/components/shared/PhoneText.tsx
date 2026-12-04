import type { ReactNode } from "react";
import { site } from "@content/data";
import { telLink } from "@/lib/contact";
import { cn } from "@/lib/utils";

/**
 * The office number as visible text and a tel: link (owner choice, 2026-12-04: "הגעה למשרד", footer, desktop header,
 * dock). The digits are left-to-right, so they never reorder inside Hebrew text; an icon
 * passed as children stays at the reading start. Its name is the number itself; the
 * icon-only call buttons keep "חיוג ל-…".
 */
export function PhoneText({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    // target/rel as every tel: link on the site (ButtonLink convention, spec 01).
    <a href={telLink()} target="_blank" rel="noopener" className={cn("whitespace-nowrap", className)}>
      {children}
      <span dir="ltr" className="num">
        {site.office.phoneDisplay}
      </span>
    </a>
  );
}

/** The number in the home and legal headers (wide screens), next to the contact icons. */
export const HEADER_PHONE_CLASS = "inline-flex min-h-11 items-center text-[15px] font-bold tracking-[0.03em] text-on-dark no-underline transition-colors duration-200 hover:text-brass";
