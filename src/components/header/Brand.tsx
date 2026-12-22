import { site } from "@content/data";
import { cn } from "@/lib/utils";

/** Name + "עורך דין ונוטריון · חדרה". Links to the top of the page, or home ("/") from other pages. */
export function Brand({
  href = "#",
  tone = "dark",
  className,
}: {
  href?: string;
  /** Ground under the brand: the dark hero card (home, legal) or the light inner pages (spec 22). */
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  const { office } = site;
  return (
    <a href={href} className={cn(
        "flex min-h-11 flex-col justify-center leading-[1.1] no-underline",
        light ? "text-ink" : "text-on-dark",
        className,
      )}>
      <span className="font-serif text-[19px] font-bold tablet:text-[21px]">{office.shortName}</span>
      <span className={cn("mt-1 text-[12.5px] tracking-[0.04em]", light ? "text-muted" : "text-on-dark-soft")}>
        {office.title} · {office.city}
      </span>
    </a>
  );
}
