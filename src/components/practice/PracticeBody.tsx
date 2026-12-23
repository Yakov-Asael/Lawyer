import { site, type Faq, type PracticeArea, type PracticePage } from "@content/data";
import { NumText } from "@/components/shared";

const H2 = "font-serif text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.1] font-bold";

/**
 * The reading column of a practice-area page (spec 22): services, quote, process, FAQ. `faq` is the published list,
 * the same one the page builds its FAQPage JSON-LD from.
 */
export function PracticeBody({ page, area, faq }: { page: PracticePage; area: PracticeArea; faq: readonly Faq[] }) {
  const copy = site.practicePage;
  const services = [...area.services, ...(page.extraServices ?? [])];

  return (
    <>
      <section aria-labelledby="services-title" className="grid gap-5">
        <h2 id="services-title" className={H2}>
          {copy.servicesHeading}
        </h2>
        <ul>
          {services.map((service) => (
            <li
              key={service}
              className="flex items-baseline gap-3.5 border-b border-bark py-3.5 text-[1.05rem] font-semibold tablet:text-[1.12rem] before:size-[7px] before:shrink-0 before:-translate-y-0.5 before:rounded-full before:bg-brass"
            >
              {service}
            </li>
          ))}
        </ul>
      </section>

      {page.pullQuote && (
        <blockquote className="border-y border-bark py-7 font-serif text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.35]">
          <p>{page.pullQuote}</p>
        </blockquote>
      )}

      <section aria-labelledby="process-title" className="grid gap-5">
        <h2 id="process-title" className={H2}>
          {copy.processHeading}
        </h2>
        <ol className="grid gap-[22px] [counter-reset:step]">
          {site.process.map((step) => (
            <li
              key={step.title}
              className={[
                "grid grid-cols-[48px_1fr] gap-x-4 gap-y-1 [counter-increment:step]",
                "before:row-span-2 before:grid before:size-12 before:place-items-center before:rounded-full before:border-[1.5px] before:border-brass-deep",
                "before:font-serif before:text-[1.2rem] before:font-bold before:text-brass-deep before:content-[counter(step)]",
              ].join(" ")}
            >
              <h3 className="self-center font-serif text-[1.25rem] font-bold">{step.title}</h3>
              <p className="text-muted">
                <NumText text={step.body} />
              </p>
            </li>
          ))}
        </ol>
      </section>

      {faq.length > 0 && (
        <section aria-labelledby="faq-title" className="grid gap-5">
          <h2 id="faq-title" className={H2}>
            {copy.faqHeading.replace("{topic}", page.faqTopic)}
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
      )}
    </>
  );
}
