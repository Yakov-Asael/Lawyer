import type { PracticeAreaId } from "@content/data";
import { cn } from "@/lib/utils";

export type AreaLink = { id: PracticeAreaId; label: string; href: string };

/** The published practice-area pages as pills (spec 22); the current one is marked for sight and screen readers. */
export function AreaNav({ links, current, label }: { links: readonly AreaLink[]; current: PracticeAreaId; label: string }) {
  return (
    <nav aria-labelledby="areas-nav" className="mx-auto max-w-[calc(900px+2*var(--gutter))] px-gutter pt-12">
      <h2 id="areas-nav" className="mb-3 font-sans text-[14.5px] font-bold text-muted">
        {label}
      </h2>
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => {
          const isCurrent = link.id === current;
          return (
            <li key={link.id}>
              <a
                href={link.href}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-pill border px-4 text-[15px] font-semibold no-underline transition-colors duration-200",
                  isCurrent ? "border-ink bg-ink text-stone" : "border-bark bg-paper text-ink hover:border-ink",
                )}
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
