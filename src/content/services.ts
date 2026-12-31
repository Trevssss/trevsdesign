import { startPrice } from './packages';

export type ServiceSlug = "web" | "brand" | "campaign" | "care";

export type ServiceStep = { index: string; title: string; text: string };

export type ServiceDetail = {
  slug: ServiceSlug;
  href: string;
  navLabel: string;
  startPriceSlug: string;
  contactService: "website" | "branding" | "graphics";
  eyebrow: string;
  title: string;
  lede: string;
  ctaLabel: string;
  /** Prompt's three-word shorthand (Structure/Conversion/Build etc.). */
  method: string;
  indexDescription: string;
  indexList: string[];
  indexCta: string;
  steps: ServiceStep[];
  packagesHeading: string;
  packagesIntro: string;
  closingEyebrow: string;
  closingTitle: string;
  closingText: string;
  closingBullets: string[];
};

export const SERVICES_INDEX = {
  eyebrow: "Services / Built around the job",
  title: "Pick one job, or build the brand and website together.",
  lede: "Choose a focused starting point or combine brand and web for a more coherent launch.",
};

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "web",
    href: "/services/web",
    navLabel: "Web design & build",
    startPriceSlug: "landing-page",
    contactService: "website",
    eyebrow: "Web design / Clear, fast, useful",
    title: "A website that helps the right visitor choose you.",
    lede: "We combine positioning, information architecture and responsive front-end craft so your site explains the value, answers the hard questions and makes the next step obvious.",
    ctaLabel: "Get a web quote",
    method: "Structure, conversion, build",
    indexDescription:
      "For businesses that need a clear, credible digital home and a smoother path from visit to enquiry.",
    indexList: ["Landing pages", "Business websites", "Website redesigns", "Online stores and custom web apps"],
    indexCta: "View web packages",
    packagesHeading: "Choose the level your current stage needs.",
    packagesIntro:
      "All packages include responsive design, basic SEO structure and a handover checklist.",
    steps: [
      {
        index: "01 / STRUCTURE",
        title: "Explain the offer",
        text: "We organise your pages around the decisions visitors make, not an internal org chart.",
      },
      {
        index: "02 / CONVERSION",
        title: "Make action easy",
        text: "Clear calls to action, useful proof and a focused enquiry journey reduce avoidable friction.",
      },
      {
        index: "03 / BUILD",
        title: "Perform on real devices",
        text: "Responsive layouts, optimised assets and accessible markup keep the experience dependable.",
      },
    ],
    closingEyebrow: "Packages include",
    closingTitle: "A website built to be handed over, not held hostage.",
    closingText:
      "Web design and build covers landing pages, business sites, CMS-ready builds, e-commerce and custom web apps. Every package includes responsive design, basic SEO structure and a handover checklist.",
    closingBullets: [
      "Landing pages",
      "Business sites",
      "CMS-ready builds",
      "E-commerce and custom web apps",
      "Responsive design, basic SEO structure and a handover checklist in every package",
    ],
  },
  {
    slug: "brand",
    href: "/services/brand",
    navLabel: "Logo & brand identity",
    startPriceSlug: "starter-logo",
    contactService: "branding",
    eyebrow: "Brand identity / Recognise. Remember. Repeat.",
    title: "A visual system built to carry the business forward.",
    lede: "We develop marks, colour, typography and practical brand rules that make your business feel consistent, from your first sales conversation to packaging and social content.",
    ctaLabel: "Get a brand quote",
    method: "Position, system, apply",
    indexDescription:
      "For founders and growing teams that need a distinct, consistent look across everything they put out.",
    indexList: ["Logo systems", "Full brand identity", "Packaging design", "Company profiles and pitch decks"],
    indexCta: "View brand packages",
    packagesHeading: "From a strong first mark to a complete system.",
    packagesIntro:
      "Every tier states the concepts, revisions, timeline and files included.",
    steps: [
      {
        index: "01 / POSITION",
        title: "Find the point of view",
        text: "We clarify the audience, category and reason the brand should be remembered.",
      },
      {
        index: "02 / SYSTEM",
        title: "Build a flexible identity",
        text: "Logo variations, colour, type and usage rules work across the places the brand will actually appear.",
      },
      {
        index: "03 / APPLY",
        title: "Show it in context",
        text: "Mock-ups and launch assets make the system easier to approve, use and extend.",
      },
    ],
    closingEyebrow: "Brand kit showcase",
    closingTitle: "One system, applied with purpose.",
    closingText:
      "Logo and brand identity covers logo systems, colour and type, mini guidelines, launch and social kits. A complete identity includes usable variations, palette, typography and context, as well as the logo file.",
    closingBullets: [
      "Logo variations: primary, compact and monochrome marks prepared for the contexts they will actually meet.",
      "Colour + type: a restrained palette and a practical type pairing give the team rules, not just inspiration.",
      "Real-world mock-ups: packaging, signage and social applications test whether the system survives outside the presentation deck.",
    ],
  },
  {
    slug: "campaign",
    href: "/services/campaign",
    navLabel: "Flier, poster & social",
    startPriceSlug: "single-flier",
    contactService: "graphics",
    eyebrow: "Campaign design / Built for attention",
    title: "Make the launch easy to notice and easy to understand.",
    lede: "We create focused print and social assets that carry the message, retain the brand and adapt cleanly across the formats your campaign needs.",
    ctaLabel: "Get a campaign quote",
    method: "Message, system, output",
    indexDescription:
      "For launches, events and ongoing campaigns that need focused creative without losing the brand thread.",
    indexList: ["Single fliers and campaign packs", "Banners, billboards and signage", "Motion graphics", "Monthly social retainers"],
    indexCta: "View campaign packages",
    packagesHeading: "Start with one asset or build a complete campaign set.",
    packagesIntro:
      "Prices vary with format count, copy complexity and production requirements.",
    steps: [
      {
        index: "01 / MESSAGE",
        title: "Lead with one idea",
        text: "We make the most important offer or event detail immediate before adding visual energy.",
      },
      {
        index: "02 / SYSTEM",
        title: "Repeat with purpose",
        text: "Templates and size rules keep a campaign coherent without making every asset identical.",
      },
      {
        index: "03 / OUTPUT",
        title: "Ready for use",
        text: "Files are organised for print, social and paid media with the right format and resolution.",
      },
    ],
    closingEyebrow: "What a campaign covers",
    closingTitle: "One message, carried through every format.",
    closingText:
      "Flier, poster and social covers single fliers, campaign packs, print-ready artwork and monthly retainers. Message, system, output: one idea, repeated with purpose, delivered ready for use.",
    closingBullets: [
      "Single fliers",
      "Campaign packs",
      "Print-ready artwork",
      "Monthly retainers",
      "Files organised for print, social and paid media",
    ],
  },
  {
    slug: "care",
    href: "/services/care",
    navLabel: "Website care",
    startPriceSlug: "care",
    contactService: "website",
    eyebrow: "Website care / After launch",
    title: "Keep the site healthy after launch.",
    lede: "Two monthly care plans cover the work that keeps a website dependable after handover. Domain and hosting are not included.",
    ctaLabel: "Ask about care",
    method: "Update, back up, monitor",
    indexDescription:
      "For businesses that want updates, backups and monitoring handled after launch.",
    indexList: ["Minor updates", "Backups", "Uptime monitoring", "SEO fixes, reports and priority support on Growth care"],
    indexCta: "View care plans",
    steps: [
      {
        index: "01 / CARE",
        title: "Keep it current",
        text: `Care is ${startPrice('care')}/month for minor updates, backups and uptime monitoring.`,
      },
      {
        index: "02 / GROWTH CARE",
        title: "Keep it improving",
        text: `Growth care is ${startPrice('growth-care')}/month and adds SEO fixes, reports and priority support.`,
      },
      {
        index: "03 / EXCLUSIONS",
        title: "What is separate",
        text: "Domain and hosting are bought in your name and billed at cost.",
      },
    ],
    packagesHeading: "Two monthly plans.",
    packagesIntro: "Both plans exclude domain and hosting.",
    closingEyebrow: "Care plans include",
    closingTitle: "Clear monthly support, no mystery.",
    closingText:
      "Care covers minor updates, backups and uptime monitoring. Growth care includes everything in Care, plus SEO fixes, reports and priority support.",
    closingBullets: [
      `Care: ${startPrice('care')}/month — minor updates, backups, uptime monitoring`,
      `Growth care: ${startPrice('growth-care')}/month — everything in Care, SEO fixes, reports, priority support`,
      "Domain and hosting are excluded from both plans",
    ],
  },
];

export const BUNDLES = {
  eyebrow: "Need a combination?",
  title: "Start with the business problem, not a service menu.",
  lede: "Tell us what has to change. We will recommend the smallest useful scope and explain where a bundle creates real value.",
  note: "Web + brand bundles get a modest discount when scoped together.",
  cardTitle: "Popular bundles",
  items: [
    "Brand identity + 1-page launch site",
    "Full brand system + business website",
    "Campaign launch pack + social template kit",
  ],
  cta: "Discuss your project",
};

export function getService(slug: string): ServiceDetail | undefined {
  return SERVICE_DETAILS.find((service) => service.slug === slug);
}
