import Image from "next/image";
import { site, type PracticeArea, type PracticePage } from "@content/data";
import { ContactButtons } from "@/components/shared";
import portrait from "../../../design/assets/yossi-shukrun-cohen-portrait.webp";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/**
 * The centered opening of a practice-area page (spec 22): breadcrumbs, H1, byline, lead and the contact pair.
 * Labelled "hero-title" like the home hero, so the phone dock (spec 14) waits until it has scrolled away.
 * Phones: the pair is two round icons side by side (owner, 2026-12-15); the full names stay as aria-label.
 */
export function PracticeHero({ page, area, crumbs }: { page: PracticePage; area: PracticeArea; crumbs: readonly Crumb[] }) {
  const copy = site.practicePage;
  const byline = copy.byline.replace("{years}", String(site.office.yearsOfPractice));

  return (
    <section
      aria-labelledby="hero-title"
      className="grid justify-items-center border-b border-bark px-gutter pt-[clamp(28px,4vw,56px)] pb-[clamp(28px,3.5vw,44px)] text-center"
    >
      <Breadcrumbs crumbs={crumbs} label={copy.crumbsLabel} />
      <h1
        id="hero-title"
        className="mx-auto mt-6 mb-[22px] max-w-[14ch] font-serif text-[clamp(2.3rem,6vw,5.6rem)] leading-none font-bold text-balance"
      >
        {page.h1[0]} <span className="text-brass-deep">{page.h1[1]}</span>
      </h1>
      <div className="mb-[26px] flex items-center gap-3.5 text-start">
        <Image
          src={portrait}
          alt=""
          width={56}
          height={56}
          sizes="56px"
          className="size-14 rounded-full bg-field object-cover object-[50%_25%]"
        />
        <p className="leading-snug">
          <b className="block font-bold">{site.office.name}</b>
          <small className="text-[14.5px] text-muted">{byline}</small>
        </p>
      </div>
      <p className="mx-auto mb-7 max-w-[56ch] type-lead text-muted">{page.lead}</p>
      <ContactButtons tone="light" topic={area.whatsappTopic} className="justify-center max-tablet:hidden" />
      <ContactButtons tone="light" topic={area.whatsappTopic} label={site.ui.whatsappCta} iconOnly className="justify-center tablet:hidden" />
    </section>
  );
}
