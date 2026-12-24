import type { PracticeService } from "@content/data";
import { Reveal } from "@/components/motion";
import { DrawIcon } from "./DrawIcon";

/**
 * The services of a practice-area page as a grid of cards (spec 22, round 4 A): four a row from 900px, two below.
 * Each icon draws itself as its card comes into view (DrawIcon) and stays drawn and still with motion off. The card
 * styles sit on an inner element: Reveal's own transition (opacity, transform) would otherwise cancel the hover lift.
 * The detail line shows from 600px.
 */
export function ServiceGrid({ services }: { services: readonly PracticeService[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 tablet:gap-3.5 desk:grid-cols-4">
      {services.map((service, i) => {
        return (
          <Reveal key={service.name} as="li" delay={i * 70} className="grid">
            <div className="group grid content-start gap-2.5 rounded-md border border-bark bg-paper p-4 shadow-file transition-[border-color,translate] duration-300 hover:-translate-y-[3px] hover:border-brass tablet:p-[22px]">
              <span className="grid size-[46px] place-items-center rounded-[13px] bg-brass/16 text-brass-deep tablet:size-14 tablet:rounded-[16px]">
                <DrawIcon name={service.icon} className="size-6 tablet:size-7" />
              </span>
              <span className="mt-1.5 font-serif text-[1.05rem] leading-[1.2] font-bold tablet:text-[1.2rem]">{service.name}</span>
              {service.detail && <span className="hidden text-[14.5px] leading-normal text-muted tablet:block">{service.detail}</span>}
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}
