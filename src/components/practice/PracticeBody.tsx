import { site, type Faq, type PracticePage } from "@content/data";
import { NumText } from "@/components/shared";
import { ServiceGrid } from "./ServiceGrid";

const H2 = "font-serif text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.1] font-bold";

/** Services and the pull quote (spec 22): the part of the page before the shared process section. */
export function PracticeServices({ page }: { page: PracticePage }) {
  return (
    <div className="mx-auto grid max-w-content gap-[clamp(56px,7vw,96px)] px-gutter py-[clamp(64px,8vw,120px)]">
      <section aria-labelledby="services-title">
        <h2 id="services-title" className={`${H2} mb-[clamp(24px,3vw,40px)]`}>
          {site.practicePage.servicesHeading}
        </h2>
        <ServiceGrid services={page.services} />
      </section>
      {page.pullQuote && (
        <blockquote className="max-w-[40em] border-s-[3px] border-brass ps-6 font-serif text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.35]">
          <p>{page.pullQuote}</p>
        </blockquote>
      )}
    </div>
  );
}

/**
 * The page's FAQ (spec 22). `faq` is the published list, the same one the page builds its FAQPage JSON-LD from.
 * Native <details>, the first one open.
 */
export function PracticeFaq({ page, faq }: { page: PracticePage; faq: readonly Faq[] }) {
  if (faq.length === 0) return null;
  return (
    <section aria-labelledby="faq-title" className="mx-auto max-w-[calc(900px+2*var(--gutter))] px-gutter pt-[clamp(64px,8vw,120px)]">
      <h2 id="faq-title" className={`${H2} mb-[clamp(24px,3vw,40px)]`}>
        {site.practicePage.faqHeading.replace("{topic}", page.faqTopic)}
      </h2>
      <div className="border-t border-ink">
        {faq.map((item, i) => (
          <details key={item.question} open={i === 0} className="faq-item group border-b border-bark">
            <summary
              className={[
                "flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3.5 font-serif text-[1.12rem] font-bold tablet:text-[1.2rem]",
                "transition-colors hover:text-brass-deep [&::-webkit-details-marker]:hidden",
                // A chevron from two physical borders: down when closed, up when open, the same in RTL.
                "after:size-[11px] after:shrink-0 after:-translate-y-[3px] after:rotate-45 after:border-r-2 after:border-b-2 after:border-brass-deep",
                "after:transition-transform after:duration-300 group-open:after:translate-y-[3px] group-open:after:-rotate-[135deg]",
              ].join(" ")}
            >
              {item.question}
            </summary>
            <p className="max-w-[68ch] pb-[18px] text-muted">
              <NumText text={item.answer} />
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
