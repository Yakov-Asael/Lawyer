import { z } from "zod";
import { PRACTICE_AREA_IDS } from "./ids";

/**
 * Content contract (specs/content-contract.md).
 * Every piece of office data and site copy is validated here at build time.
 */

export { PLACEHOLDER_PATTERN } from "./ids";

/** Copy rules from CLAUDE.md: no em-dashes, no emojis in site copy. */
const EM_DASH = /—/;
const EMOJI = /\p{Extended_Pictographic}/u;

// Checked, not trimmed: the contract has no transforms, so the parsed content equals the raw object (see data.ts).
const copy = z
  .string()
  .min(1)
  .refine((s) => s === s.trim(), "No leading or trailing whitespace in site copy")
  .refine((s) => !EM_DASH.test(s), "No em-dashes in site copy")
  .refine((s) => !EMOJI.test(s), "No emojis in site copy");

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "HH:MM, 24-hour");

/** Machine-readable hours for JSON-LD and the Google Business Profile; `hours` is the visible sentence. */
export const OpeningHours = z
  .object({
    days: z.array(z.enum(["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"])).min(1),
    opens: time,
    closes: time,
  })
  .refine((h) => h.opens < h.closes, { message: "opens must be before closes", path: ["closes"] });

export const Office = z.object({
  name: copy,
  shortName: copy,
  monogram: copy,
  title: copy,
  city: copy,
  address: copy,
  phoneDisplay: z.string().regex(/^05\d-\d{3}-\d{4}$/),
  phoneE164: z.string().regex(/^\+9725\d{8}$/),
  whatsappE164: z.string().regex(/^9725\d{8}$/),
  email: z.email(),
  yearsOfPractice: z.number().int().positive(),
  /** Years of admission, as confirmed by Yossi (lawyer, notary). */
  licensed: z.object({ lawyer: z.number().int().min(1950), notary: z.number().int().min(1950) }),
  hours: copy.optional(),
  openingHours: OpeningHours.optional(),
  accessAndParking: copy.optional(),
  education: copy.optional(),
  /**
   * The verified Google Business Profile (docs/google-business-profile.md). Its share link is where every
   * "Google Maps" button goes and feeds JSON-LD hasMap/sameAs; geo is the profile's pin, added once known.
   */
  googleProfile: z
    .object({
      url: z.url({ protocol: /^https$/, hostname: /^(maps\.app\.goo\.gl|www\.google\.com)$/ }),
      geo: z.object({ latitude: z.number().min(29).max(34), longitude: z.number().min(34).max(36) }).optional(),
    })
    .optional(),
});

export const PracticeAreaId = z.enum(PRACTICE_AREA_IDS);

export const PracticeArea = z.object({
  id: PracticeAreaId,
  tabLabel: copy,
  headline: copy,
  lead: copy,
  services: z.array(copy).min(3).max(7),
  whatsappTopic: copy,
  ctaLabel: copy,
  /** Shown under the service list while it is unconfirmed; a "[placeholder...]" note blocks production. */
  servicesNote: copy.optional(),
});

export const ProcessStep = z.object({ title: copy, body: copy });

export const Review = z.object({
  quote: copy.pipe(z.string().min(40)),
  clientName: copy,
  /** Optional: a review the office received outside the form may not name its area yet; the card then omits it. */
  area: PracticeAreaId.optional(),
  consentConfirmed: z.literal(true),
});

/** In-page navigation target: "#" + a section id. */
export const NavLink = z.object({ label: copy, href: z.string().regex(/^#[a-z][a-z-]*$/) });

export const Faq = z.object({ question: copy, answer: copy });

/** Pre-filled WhatsApp messages. `{topic}` is replaced with a practice area's whatsappTopic. */
export const WhatsappCopy = z.object({
  message: copy,
  topicMessage: copy.refine((s) => s.includes("{topic}"), "topicMessage must contain {topic}"),
});

export const Site = z
  .object({
    office: Office,
    whatsapp: WhatsappCopy,
    /** Interface strings that belong to no single section. */
    ui: z.object({
      skipLink: copy,
      whatsappCta: copy,
      /** Accessible name of the icon-only call button. `{phone}` is replaced with office.phoneDisplay. */
      callLabel: copy.refine((s) => s.includes("{phone}"), "callLabel must contain {phone}"),
      wazeLabel: copy,
      mapsLabel: copy,
      /** Short WhatsApp label for the compact header button. */
      whatsappShort: copy,
      /** Visible text of full-width call buttons (menu footer, dock). */
      callShort: copy,
      navLabel: copy,
      /** Accessible name of the phone contact dock (spec 14). */
      dockLabel: copy,
      menuLabel: copy,
      openMenu: copy,
      closeMenu: copy,
      whatsappSuffix: copy,
    }),
    /** Seal brand mark (spec 01): ring text around the monogram, and the word under it. */
    brand: z.object({ sealRing: copy, sealSub: copy }),
    /** Header nav (desktop) and the fuller mobile menu (spec 02). */
    navigation: z.object({ header: z.array(NavLink).min(1), menu: z.array(NavLink).min(1) }),
    hero: z.object({
      /** Small line opening the H1: the local search phrase (spec 03, spec 16). */
      kicker: copy,
      line1: copy,
      line2: copy,
      /** The practice areas as a short list under the H1 (Yossi, 2026-11-29). */
      areas: z.array(copy).min(3).max(6),
      /** One line on the personal approach, under the list, set in on-dark 600 (spec 03). */
      promise: copy,
      portraitAlt: copy,
    }),
    statement: z.object({ label: copy, text: copy, highlight: copy, footLabel: copy, footText: copy }),
    years: z.object({ eyebrow: copy, heading: copy, body: copy }),
    /** Head of the practice-areas section (spec 06). */
    areas: z.object({ heading: copy }),
    practiceAreas: z.array(PracticeArea).length(5),
    /** Reviews section copy (spec 09). */
    reviewsHead: z.object({
      eyebrow: copy,
      heading: copy,
      note: copy,
      /** Shown instead of the slider while there are no approved reviews. */
      empty: copy,
      carouselLabel: copy,
      roleDescription: copy,
      prev: copy,
      next: copy,
      readMore: copy,
      /** Accessible name of each "read more" button: starts with readMore (label in name), `{name}` = the client. */
      readMoreName: copy.refine((s) => s.includes("{name}"), "needs {name}"),
      /** Reader dialog (owner feedback): accessible title and close button. */
      readerTitle: copy,
      close: copy,
    }),
    /** Approved reviews only, each with the client's consent (option A: added by hand from the submission email). */
    reviews: z.array(Review),
    /** Head of the process section (spec 07). */
    processHead: z.object({ eyebrow: copy, heading: copy }),
    process: z.array(ProcessStep).length(3),
    /** About (spec 08). Facts are derived from `office`; only their labels are copy here. */
    about: z.object({
      eyebrow: copy,
      /** The office name split over two lines; joined with a space it must equal office.name. */
      heading: z.tuple([copy, copy]),
      paragraphs: z.array(copy).min(1),
      factLabels: z.object({
        experience: copy,
        license: copy,
        office: copy,
        education: copy,
        years: copy,
        /** Licensing fact, e.g. "עו״ד 2003 · נוטריון 2015": {lawyer} and {notary} come from office.licensed. */
        licenseValue: copy.refine((s) => s.includes("{lawyer}") && s.includes("{notary}"), "needs {lawyer} and {notary}"),
      }),
      /** Empty while the photo repeats the hero portrait (decorative); descriptive once it shows the office. */
      photoAlt: z.string(),
    }),
    // Reviews are not in this file: approved reviews come from the database (specs 18, 19).
    /** Accessibility menu copy (spec 15). */
    a11y: z.object({
      open: copy,
      title: copy,
      close: copy,
      textSize: copy,
      smaller: copy,
      larger: copy,
      reset: copy,
      options: z.object({ contrast: copy, gray: copy, links: copy, font: copy, still: copy, cursor: copy }),
    }),
    /** Visit section copy (spec 11). Address, hours and access come from `office`. */
    visit: z.object({ eyebrow: copy, heading: copy, whatsappCta: copy, mapLabel: copy }),
    /** FAQ section copy (spec 10). */
    faqHead: z.object({ heading: copy, intro: copy }),
    faq: z.array(Faq).min(3),
    finalCta: z.object({ line1: copy, line2: copy, body: copy }),
    legal: z.object({
      disclaimer: copy,
      accessibilityStatementPath: z.string().startsWith("/"),
      privacyPath: z.string().startsWith("/"),
      termsPath: z.string().startsWith("/"),
      /** Link labels for the legal pages (footer, accessibility menu). */
      accessibilityLabel: copy,
      privacyLabel: copy,
      termsLabel: copy,
      /** Legal page template copy (specs 16, 17). */
      backLabel: copy,
      updatedLabel: copy,
      tocLabel: copy,
      contactLabels: z.object({ phone: copy, email: copy, address: copy }),
    }),
    /** Branded 404 page (spec 21): title card copy, the way home, and the section links offered instead. */
    notFound: z.object({
      metaTitle: copy,
      kicker: copy,
      title: copy,
      body: copy,
      homeLabel: copy,
      linksLabel: copy,
    }),
    /** Review submission form (spec 18). Error texts quote the limits in src/lib/review-form.ts (tested). */
    reviewForm: z.object({
      open: copy,
      title: copy,
      note: copy,
      close: copy,
      labels: z.object({ name: copy, area: copy, review: copy, phone: copy }),
      hints: z.object({ name: copy, review: copy, phone: copy }),
      areaPlaceholder: copy,
      consent: copy,
      submit: copy,
      sending: copy,
      errors: z.object({
        name: copy,
        area: copy,
        reviewShort: copy,
        reviewLong: copy,
        phone: copy,
        consent: copy,
        server: copy,
      }),
      serverFallback: copy,
      whatsappMessage: copy,
      doneTitle: copy,
      doneBody: copy,
    }),
    /** Copy shared by every practice-area page (spec 22). `{years}` and `{topic}` are filled in by the page. */
    practicePage: z.object({
      crumbsLabel: copy,
      homeCrumb: copy,
      areasCrumb: copy,
      byline: copy,
      servicesHeading: copy,
      faqHeading: copy,
      areasLabel: copy,
      pageLinkLabel: copy,
    }),
    /** Search and sharing metadata (spec 16). */
    seo: z.object({
      description: copy.max(155),
      ogImageAlt: copy,
    }),
  })
  .refine((s) => s.about.heading.join(" ") === s.office.name, {
    message: "about.heading lines must join to office.name",
    path: ["about", "heading"],
  })
  .refine((s) => s.statement.text.includes(s.statement.highlight), {
    message: "statement.highlight must appear verbatim in statement.text",
    path: ["statement", "highlight"],
  })
  .refine(
    (s) =>
      s.practiceAreas.map((a) => a.id).join() === PracticeAreaId.options.join(),
    { message: "practiceAreas must be family, real-estate, torts, civil, notary in that order", path: ["practiceAreas"] },
  );

/** Contact details printed on a legal page (e.g. the accessibility coordinator). */
export const LegalContact = z.object({
  name: copy,
  phoneDisplay: Office.shape.phoneDisplay,
  phoneE164: Office.shape.phoneE164,
  email: z.email(),
  address: copy.optional(),
});

/** One numbered clause. Lists render as bullets after the paragraphs. */
export const LegalSection = z.object({
  heading: copy,
  body: z.array(copy).min(1),
  items: z.array(copy).min(1).optional(),
  contact: LegalContact.optional(),
  /** Pointers to other pages (e.g. the privacy policy), rendered after the paragraphs. Internal paths only. */
  links: z.array(z.object({ label: copy, href: z.string().regex(/^\/[a-z-]*$/) })).min(1).optional(),
});

/**
 * A legal page (specs 16, 17). `approved` stays false until Yossi, as the lawyer, signs off on the wording;
 * an unapproved page blocks a production build like a placeholder does.
 */
export const LegalPage = z.object({
  slug: z.enum(["accessibility", "privacy", "terms"]),
  title: copy,
  /** ISO date, shown as dd.mm.yyyy. */
  updatedAt: z.iso.date(),
  approved: z.boolean(),
  intro: copy.optional(),
  sections: z.array(LegalSection).min(1),
});

/** The route of each area's page (spec 22): fixed here, so a page can never shadow another route. */
export const PRACTICE_PATHS = {
  family: "/family-law",
  "real-estate": "/real-estate",
  torts: "/torts",
  civil: "/civil-law",
  notary: "/notary",
} as const satisfies Record<z.infer<typeof PracticeAreaId>, string>;

/** Icons a practice-page service can show (spec 22); the component maps each key to a lucide icon. */
export const ServiceIcon = z.enum([
  "scale",
  "users",
  "scroll",
  "stamp",
  "baby",
  "handshake",
  "heart-handshake",
  "shield-check",
  "home",
  "file-text",
  "car",
  "briefcase",
  "pen",
]);

/** A service card on a practice page: the name, its icon, and one line on desktop. */
export const PracticeService = z.object({ name: copy, icon: ServiceIcon, detail: copy.optional() });

/**
 * One practice-area page (spec 22). `approved` stays false until Yossi signs off on the copy: an unapproved page is
 * built on previews and left out of production (route, sitemap, links), so it never blocks a release.
 */
export const PracticePage = z
  .object({
    id: PracticeAreaId,
    path: z.string(),
    metaTitle: copy,
    metaDescription: copy.max(155),
    /** The H1 in two parts: the area, then the city phrase (set in brass-deep). */
    h1: z.tuple([copy, copy]),
    lead: copy,
    /** The service cards, in order (spec 22). Every service of the area on the home page must be among them. */
    services: z.array(PracticeService).min(3).max(12),
    pullQuote: copy.optional(),
    /** The area as it reads inside the FAQ heading ("שאלות נפוצות על {topic}"). */
    faqTopic: copy,
    faq: z.array(Faq).min(3).max(5),
    approved: z.boolean(),
  })
  .refine((p) => p.path === PRACTICE_PATHS[p.id], { message: "path must match PRACTICE_PATHS for its area", path: ["path"] });

export type Office = z.infer<typeof Office>;
export type PracticeArea = z.infer<typeof PracticeArea>;
export type PracticeAreaId = z.infer<typeof PracticeAreaId>;
export type ProcessStep = z.infer<typeof ProcessStep>;
export type Review = z.infer<typeof Review>;
export type Faq = z.infer<typeof Faq>;
export type NavLink = z.infer<typeof NavLink>;
export type WhatsappCopy = z.infer<typeof WhatsappCopy>;
export type Site = z.infer<typeof Site>;
export type LegalContact = z.infer<typeof LegalContact>;
export type LegalSection = z.infer<typeof LegalSection>;
export type LegalPage = z.infer<typeof LegalPage>;
export type LegalSlug = LegalPage["slug"];
export type PracticePage = z.infer<typeof PracticePage>;
export type PracticeService = z.infer<typeof PracticeService>;
export type ServiceIcon = z.infer<typeof ServiceIcon>;
