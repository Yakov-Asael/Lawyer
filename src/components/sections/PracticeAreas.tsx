import { practicePageFor, site, type PracticeArea } from "@content/data";
import { WhatsAppIcon } from "@/components/icons";
import { SectionHeading } from "@/components/shared";
import { ButtonLink } from "@/components/ui/button";
import { waLink, waName } from "@/lib/contact";
import { fileStickTop } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { FileStack } from "./FileStack";

/**
 * Practice areas as stacked court files (spec 06). File i sticks at `fileStickTop(i)`, one tab below the previous, so
 * every earlier tab stays in view; FileStack fades a covered file's content. Colours follow the file order: ink,
 * field, paper, ink, brass.
 */

type Tone = { surface: string; dot: string; lead: string; rule: string; cta: "brass" | "ink" };

const TONES: readonly Tone[] = [
  { surface: "on-dark bg-ink text-on-dark", dot: "before:bg-brass", lead: "text-on-dark-soft", rule: "border-line-dark", cta: "brass" },
  { surface: "on-dark bg-field text-on-dark", dot: "before:bg-brass", lead: "text-on-dark-soft", rule: "border-line-dark", cta: "brass" },
  { surface: "bg-paper text-ink", dot: "before:bg-ink", lead: "text-muted", rule: "border-bark", cta: "ink" },
  { surface: "on-dark bg-ink text-on-dark", dot: "before:bg-brass", lead: "text-on-dark-soft", rule: "border-line-dark", cta: "brass" },
  // Brass ground: the default brass-deep focus ring would vanish, so it switches to ink.
  { surface: "bg-brass text-ink [--focus:var(--ink)]", dot: "before:bg-ink", lead: "text-ink", rule: "border-ink/20", cta: "ink" },
];

function CourtFile({ area, index }: { area: PracticeArea; index: number }) {
  const tone = TONES[index % TONES.length]!;
  const headingId = `area-${area.id}`;
  const page = practicePageFor(area.id);

  return (
    <article
      data-file
      aria-labelledby={headingId}
      // Motion off: no stacking. The files follow one another, each with its own tab, so no covered file is ever left
      // as an empty surface (audit 2026-12-02, #15).
      className="sticky still:static"
      style={{ top: fileStickTop(index) }}
    >
      <div
        className={cn(
          "-mb-px flex min-h-11 w-fit items-center gap-2.5 rounded-t-[14px] px-[18px] pt-[9px] pb-2.5 text-[13px] font-bold tracking-[0.06em]",
          "before:size-[7px] before:shrink-0 before:rounded-full tablet:px-[22px] tablet:pt-2.5 tablet:pb-3 tablet:text-sm",
          tone.surface,
          tone.dot,
        )}
      >
        {area.tabLabel}
      </div>
      <div
        className={cn(
          "grid min-h-[clamp(340px,44vh,420px)] gap-7 rounded-md rounded-ss-none p-[clamp(28px,4vw,52px)] pt-[52px] shadow-file",
          "tablet:pt-[clamp(28px,4vw,52px)] desk:grid-cols-[1.1fr_1fr] desk:items-start",
          tone.surface,
        )}
      >
        <div>
          {/* data-line: FileStack fades each line of a covered file as the next file reaches it (spec 06). */}
          <h3 data-line id={headingId} className="type-h3-file font-bold">
            {area.headline}
          </h3>
          <p data-line className={cn("mt-3.5 max-w-[28em] type-lead", tone.lead)}>
            {area.lead}
          </p>
          <ButtonLink
            data-line
            href={waLink(area.whatsappTopic)}
            variant={tone.cta}
            className="mt-[26px]"
            aria-label={waName(area.ctaLabel)}
          >
            {/* Like every other "צרו קשר" button: the icon says where the tap goes (audit 2026-12-02 #20). */}
            <WhatsAppIcon />
            <span>{area.ctaLabel}</span>
          </ButtonLink>
          {/* Only when this build publishes the area's page (spec 22). Its own line, so it fades like the others. */}
          {page && (
            <a
              data-line
              href={page.path}
              className="ms-6 mt-[26px] inline-flex min-h-11 items-center align-middle font-bold underline decoration-1 underline-offset-[5px] transition-opacity hover:opacity-80"
            >
              {site.practicePage.pageLinkLabel}
              <span className="sr-only">: {area.tabLabel}</span>
            </a>
          )}
        </div>
        <div>
          <ul>
            {area.services.map((service) => (
              <li
                data-line
                key={service}
                className={cn(
                  "flex items-center gap-3 border-b py-2.5 text-[15px] tablet:py-[13px] tablet:text-[17px]",
                  "before:size-1.5 before:shrink-0 before:rounded-full before:bg-current before:opacity-55",
                  tone.rule,
                )}
              >
                {service}
              </li>
            ))}
          </ul>
          {area.servicesNote && <p data-line className={cn("mt-3 text-sm", tone.lead)}>{area.servicesNote}</p>}
        </div>
      </div>
    </article>
  );
}

export function PracticeAreas() {
  const { areas, practiceAreas } = site;

  return (
    <section
      id="areas"
      aria-labelledby="areas-title"
      className="mx-auto max-w-wide px-gutter pt-[clamp(90px,12vw,170px)] pb-10"
    >
      <SectionHeading
        id="areas-title"
        lines={[areas.heading]}
        size="areas"
        className="mb-[clamp(40px,6vw,70px)]"
      />
      <FileStack className="grid gap-[clamp(24px,4vh,40px)]">
        {practiceAreas.map((area, i) => (
          <CourtFile key={area.id} area={area} index={i} />
        ))}
      </FileStack>
    </section>
  );
}
