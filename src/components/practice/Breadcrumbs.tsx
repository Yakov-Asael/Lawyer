import { cn } from "@/lib/utils";

export type Crumb = { name: string; href: string };

/**
 * Breadcrumbs on the dark hero card (spec 22): an ordered list in a labelled nav; the last crumb is the page itself (aria-current).
 * The separators are CSS chevrons drawn with physical borders, so RTL cannot flip them the wrong way.
 */
export function Breadcrumbs({ crumbs, label, className }: { crumbs: readonly Crumb[]; label: string; className?: string }) {
  return (
    <nav aria-label={label} className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14.5px] text-on-dark-soft">
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li
              key={crumb.href}
              className={cn(
                "flex items-center gap-2",
                // Points left: the next crumb in reading order (RTL).
                i > 0 && "before:size-1.5 before:-rotate-45 before:border-t-[1.5px] before:border-l-[1.5px] before:border-current",
              )}
            >
              {last ? (
                <span aria-current="page" className="text-on-dark">
                  {crumb.name}
                </span>
              ) : (
                // A plain <a>: a full load, as the brand link (the home page sets its motion state before first paint).
                <a href={crumb.href} className="inline-flex min-h-11 items-center no-underline hover:underline hover:underline-offset-4">
                  {crumb.name}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
