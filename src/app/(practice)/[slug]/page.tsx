import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  isProductionBuild,
  practiceArea,
  practicePages,
  publishedPracticePages,
  site,
} from "@content";
import { AreaNav } from "@/components/practice/AreaNav";
import { PracticeBody } from "@/components/practice/PracticeBody";
import { PracticeHero } from "@/components/practice/PracticeHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { faqJsonLd, publishedFaq } from "@/lib/faq";
import { practiceAreaLinks, practiceCrumbs } from "@/lib/practice-pages";
import { baseOpenGraph } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-url";
import { cn } from "@/lib/utils";
import {
  breadcrumbJsonLd,
  jsonLdScript,
  serviceJsonLd,
} from "@/lib/structured-data";

/** Only this build's published pages exist (spec 22): drafts on previews, approved pages in production. */
const pages = publishedPracticePages(practicePages, isProductionBuild);

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map((page) => ({ slug: page.path.slice(1) }));
}

type Props = { params: Promise<{ slug: string }> };

const findPage = (slug: string) =>
  pages.find((page) => page.path === `/${slug}`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = findPage((await params).slug);
  if (!page) return {};
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: page.path },
    openGraph: {
      ...baseOpenGraph,
      title: page.metaTitle,
      description: page.metaDescription,
      url: page.path,
    },
  };
}

export default async function PracticePage({ params }: Props) {
  const page = findPage((await params).slug);
  if (!page) notFound();

  const area = practiceArea(page.id);
  const crumbs = practiceCrumbs(page, area);
  const areaLinks = practiceAreaLinks(pages);
  const label = site.practicePage.areasLabel;
  const hasOthers = areaLinks.length > 1;
  const faq = publishedFaq(page.faq, isProductionBuild);
  const jsonLd = [
    breadcrumbJsonLd(
      crumbs.map((c) => ({ name: c.name, url: absoluteUrl(c.href) })),
    ),
    serviceJsonLd({
      name: area.tabLabel,
      description: page.metaDescription,
      url: absoluteUrl(page.path),
      homeUrl: absoluteUrl("/"),
      city: site.office.city,
    }),
    ...(faq.length > 0 ? [faqJsonLd(faq)] : []),
  ];

  return (
    <>
      <PracticeHero page={page} area={area} crumbs={crumbs} />
      {/* The area list only once there is another page to go to (spec 22). */}
      <div
        className={cn(
          "mx-auto grid max-w-content gap-10 px-gutter",
          hasOthers && "nav:grid-cols-[220px_minmax(0,1fr)] nav:gap-[72px]",
        )}
      >
        {hasOthers && (
          <AreaNav
            links={areaLinks}
            current={page.id}
            label={label}
            variant="side"
            className="hidden self-start pt-[clamp(32px,4vw,56px)] nav:sticky nav:top-6 nav:block"
          />
        )}
        <div className={cn("grid max-w-[72ch] gap-[clamp(48px,6vw,80px)] pt-[clamp(32px,4vw,56px)] pb-[clamp(56px,7vw,100px)]", !hasOthers && "mx-auto w-full")}>
          <PracticeBody page={page} area={area} faq={faq} />
          {hasOthers && (
            <AreaNav
              links={areaLinks}
              current={page.id}
              label={label}
              variant="pills"
              className="nav:hidden"
            />
          )}
        </div>
      </div>
      <FinalCta topic={area.whatsappTopic} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
    </>
  );
}
