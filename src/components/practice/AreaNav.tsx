import type { PracticeAreaId } from "@content/data";
import { cn } from "@/lib/utils";

export type AreaLink = { id: PracticeAreaId; label: string; href: string };

type AreaNavProps = {
  links: readonly AreaLink[];
  current: PracticeAreaId;
  label: string;
  /** "side": the sticky list beside the reading column (≥1000px). "pills": the row after the FAQ on phones. */
  variant: "side" | "pills";
  className?: string;
};

/** The practice areas with a published page (spec 22); the current one is marked for sight and for screen readers. */
export function AreaNav({ links, current, label, variant, className }: AreaNavProps) {
  const headingId = `areas-${variant}`;
  const side = variant === "side";

  return (
    <nav aria-labelledby={headingId} className={className}>
      <h2 id={headingId} className={cn("mb-2.5 font-sans text-[14.5px] font-bold text-muted", !side && "mb-3")}>
        {label}
      </h2>
      <ul className={side ? "grid border-s border-bark" : "flex flex-wrap gap-2"}>
        {links.map((link) => {
          const isCurrent = link.id === current;
          return (
            <li key={link.id}>
              <a
                href={link.href}
                aria-current={isCurrent ? "page" : undefined}
                className={
                  side
                    ? cn(
                        "-ms-px flex min-h-11 items-center border-s-2 ps-4 font-semibold no-underline transition-colors duration-200",
                        isCurrent ? "border-brass-deep text-ink" : "border-transparent text-muted hover:text-ink",
                      )
                    : cn(
                        "inline-flex min-h-11 items-center rounded-pill border px-4 text-[15px] font-semibold no-underline transition-colors duration-200",
                        isCurrent ? "border-ink bg-ink text-stone" : "border-bark bg-paper text-ink hover:border-ink",
                      )
                }
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
