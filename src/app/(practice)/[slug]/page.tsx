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
import { PracticeFaq, PracticeServices } from "@/components/practice/PracticeBody";
import { PracticeHero } from "@/components/practice/PracticeHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { Process } from "@/components/sections/Process";
import { faqJsonLd, publishedFaq } from "@/lib/faq";
import { practiceAreaLinks, practiceCrumbs } from "@/lib/practice-pages";
import { baseOpenGraph } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-url";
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
      <PracticeServices page={page} />
      {/* The home page's process section, as is (spec 07). */}
      <Process />
      <div className="pb-[clamp(64px,8vw,120px)]">
        <PracticeFaq page={page} faq={faq} />
        {areaLinks.length > 1 && <AreaNav links={areaLinks} current={page.id} label={site.practicePage.areasLabel} />}
      </div>
      <FinalCta topic={area.whatsappTopic} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
    </>
  );
}
