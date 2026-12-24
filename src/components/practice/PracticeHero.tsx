import { site, type PracticeArea, type PracticePage } from "@content/data";
import { ContactButtons, Eyebrow, NumText, Ruled, Seal } from "@/components/shared";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/**
 * The opening card of a practice-area page (spec 22, round 4 A): dark and ruled like the home hero, text at the reading
 * start, no portrait (the seal mark rests in the corner, as on the legal pages). Labelled "hero-title" like the home
 * hero, so the phone dock (spec 14) waits until it has scrolled away. Below 600px the contact pair is two round icons.
 */
export function PracticeHero({ page, area, crumbs }: { page: PracticePage; area: PracticeArea; crumbs: readonly Crumb[] }) {
  const copy = site.practicePage;
  // "23 שנות ניסיון" never breaks across lines.
  const [approach, years] = copy.byline.replace("{years}", String(site.office.yearsOfPractice)).split(" · ");

  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative isolate overflow-hidden rounded-lg bg-ink px-gutter pt-[clamp(120px,13vw,160px)] pb-[clamp(48px,6vw,88px)] text-on-dark"
    >
      <Ruled className="-z-10" />
      <Seal
        variant="mark"
        className="absolute -end-6 -bottom-8 -z-10 size-[clamp(150px,22vw,260px)] text-brass opacity-25"
      />
      <div className="mx-auto max-w-content">
        <div className="max-w-[820px]">
          <Breadcrumbs crumbs={crumbs} label={copy.crumbsLabel} />
          <Eyebrow className="mt-7 mb-3.5">{copy.areasLabel}</Eyebrow>
          <h1 id="hero-title" className="font-serif text-[clamp(2.4rem,5.6vw,5.2rem)] leading-none font-bold text-balance">
            {page.h1[0]} <span className="text-brass">{page.h1[1]}</span>
          </h1>
          <p className="mt-[22px] mb-[30px] max-w-[34em] type-lead text-on-dark-soft">{page.lead}</p>
          <ContactButtons tone="dark" topic={area.whatsappTopic} className="max-tablet:hidden" />
          <ContactButtons tone="dark" topic={area.whatsappTopic} label={site.ui.whatsappCta} iconOnly className="tablet:hidden" />
          <p className="mt-[26px] text-[14.5px] text-on-dark-soft">
            <b className="font-bold text-on-dark">{site.office.name}</b> · {approach}
            {years && (
              <>
                {" "}
                <span className="whitespace-nowrap">
                  {"· "}
                  <NumText text={years} />
                </span>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
