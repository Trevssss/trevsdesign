/**
 * Single source of truth for every public price.
 * /admin/packages writes numeric overrides to Supabase (table: packages).
 * Defaults below are used when Supabase is not connected or a row is missing.
 */

import { naira } from '../lib/money';

export type PackageGroup = "web" | "brand" | "campaign" | "care" | "builder";

export type PackageDef = {
  slug: string;
  group: PackageGroup;
  name: string;
  /** Table / card ordering across all packages. */
  order: number;
  /** "From" prefix, or null for a straight amount or range. */
  prefix: "From" | null;
  priceMin: number;
  priceMax: number | null;
  /** e.g. "/month" */
  suffix: string | null;
  popular: boolean;
  includes: string[];
  time: string;
  excludes: string;
  /** Hide from public package tables (still usable by the estimator). */
  unlisted?: boolean;
};

export const PACKAGES: PackageDef[] = [
  // Web
  {
    slug: "landing-page",
    group: "web",
    name: "Landing page",
    order: 1,
    prefix: "From",
    priceMin: 180000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["1 focused page", "Responsive build", "Basic SEO structure", "Handover checklist", "2 revision rounds"],
    time: "2–3 weeks",
    excludes: "Copywriting, custom integrations",
  },
  {
    slug: "business-website",
    group: "web",
    name: "Business website",
    order: 2,
    prefix: "From",
    priceMin: 450000,
    priceMax: null,
    suffix: null,
    popular: true,
    includes: ["Up to 6 pages", "CMS-ready structure", "Responsive build", "Basic SEO structure", "Handover checklist", "2 revision rounds"],
    time: "3–5 weeks",
    excludes: "Third-party platform fees",
  },
  {
    slug: "ecommerce-custom",
    group: "web",
    name: "Online store",
    order: 3,
    prefix: "From",
    priceMin: 950000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["Discovery + architecture", "Up to 10 pages", "Product catalogue, cart and checkout", "Responsive build", "Basic SEO structure", "Handover checklist", "3 revision rounds"],
    time: "6–10 weeks",
    excludes: "Payment and hosting fees",
  },
  {
    slug: "website-redesign",
    group: "web",
    name: "Website redesign",
    order: 2.5,
    prefix: "From",
    priceMin: 380000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["Review of the current site", "New design for up to 6 pages", "Rebuild on a responsive base", "Redirects from old links", "2 revision rounds"],
    time: "3–5 weeks",
    excludes: "Copywriting, moving large content archives",
  },
  {
    slug: "custom-web-app",
    group: "web",
    name: "Custom web app",
    order: 3.5,
    prefix: "From",
    priceMin: 1800000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["Discovery + architecture", "Up to 10 screens", "Custom features and database", "Admin area", "Handover checklist", "3 revision rounds"],
    time: "10–16 weeks",
    excludes: "Hosting, payment and third-party fees",
  },

  // Brand
  {
    slug: "starter-logo",
    group: "brand",
    name: "Starter logo",
    order: 4,
    prefix: "From",
    priceMin: 100000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["2 concepts", "2 revision rounds", "PNG + vector files"],
    time: "7–10 days",
    excludes: "Full guidelines, stationery",
  },
  {
    slug: "brand-identity",
    group: "brand",
    name: "Brand identity",
    order: 5,
    prefix: "From",
    priceMin: 280000,
    priceMax: null,
    suffix: null,
    popular: true,
    includes: ["3 concepts", "2 revision rounds", "Colour + typography system", "Mini guide + social kit"],
    time: "2–3 weeks",
    excludes: "Packaging production",
  },
  {
    slug: "full-brand-system",
    group: "brand",
    name: "Full brand system",
    order: 6,
    prefix: "From",
    priceMin: 650000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["3–4 concepts", "3 revision rounds", "Complete guidelines", "Stationery + mock-ups"],
    time: "3–4 weeks",
    excludes: "Physical production",
  },
  {
    slug: "packaging-design",
    group: "brand",
    name: "Packaging design",
    order: 6.5,
    prefix: "From",
    priceMin: 150000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["1 product", "2 concepts", "2 revision rounds", "Print-ready artwork", "Mock-up"],
    time: "2–3 weeks",
    excludes: "Printing, dieline engineering",
  },
  {
    slug: "company-profile",
    group: "brand",
    name: "Company profile or pitch deck",
    order: 6.7,
    prefix: "From",
    priceMin: 120000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["Up to 12 pages or slides", "2 revision rounds", "PDF + editable file"],
    time: "1–2 weeks",
    excludes: "Copywriting, photography",
  },

  // Campaign
  {
    slug: "single-flier",
    group: "campaign",
    name: "Single flier",
    order: 7,
    prefix: null,
    priceMin: 25000,
    priceMax: 45000,
    suffix: null,
    popular: false,
    includes: ["1 concept", "2 revision rounds", "Print + social export"],
    time: "3–5 days",
    excludes: "Copywriting, complex illustration",
  },
  {
    slug: "campaign-pack",
    group: "campaign",
    name: "Campaign pack",
    order: 8,
    prefix: "From",
    priceMin: 180000,
    priceMax: null,
    suffix: null,
    popular: true,
    includes: ["5 matched assets", "2 revision rounds", "Print + social sizes"],
    time: "7–14 days",
    excludes: "Paid media management",
  },
  {
    slug: "social-retainer",
    group: "campaign",
    name: "Social retainer",
    order: 9,
    prefix: "From",
    priceMin: 200000,
    priceMax: null,
    suffix: "/month",
    popular: false,
    includes: ["Monthly content plan", "Agreed asset volume", "1 revision round per batch", "Priority scheduling"],
    time: "Monthly",
    excludes: "Community management, ad spend",
  },
  {
    slug: "large-format",
    group: "campaign",
    name: "Banner, billboard or signage",
    order: 7.3,
    prefix: "From",
    priceMin: 60000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["1 design", "2 revision rounds", "Artwork at final print size"],
    time: "4–7 days",
    excludes: "Printing and installation",
  },
  {
    slug: "motion-graphic",
    group: "campaign",
    name: "Motion graphic",
    order: 7.6,
    prefix: "From",
    priceMin: 80000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["1 animation up to 15 seconds", "2 revision rounds", "Feed + story sizes"],
    time: "5–10 days",
    excludes: "Filming, voice-over, licensed music",
  },

  // Care
  {
    slug: "care",
    group: "care",
    name: "Care",
    order: 10,
    prefix: null,
    priceMin: 60000,
    priceMax: null,
    suffix: "/month",
    popular: false,
    includes: ["Minor updates", "Backups", "Uptime monitoring"],
    time: "Monthly",
    excludes: "Domain and hosting",
  },
  {
    slug: "growth-care",
    group: "care",
    name: "Growth care",
    order: 11,
    prefix: null,
    priceMin: 130000,
    priceMax: null,
    suffix: "/month",
    popular: false,
    includes: ["Everything in Care", "SEO fixes", "Reports", "Priority support"],
    time: "Monthly",
    excludes: "Domain and hosting",
  },

  // Bundles (not in the public price list, used by the estimator)
  {
    slug: "website-brand-bundle",
    group: "builder",
    name: "Website + Brand Bundle",
    order: 99,
    prefix: "From",
    priceMin: 650000,
    priceMax: null,
    suffix: null,
    popular: false,
    unlisted: true,
    includes: ["Coordinated brand direction", "Up to 6 website pages", "Responsive build", "Social profile kit", "Shared launch system"],
    time: "Scoped together",
    excludes: "Copywriting, packaging production, third-party platform fees",
  },
  {
    slug: "launch-bundle",
    group: "builder",
    name: "Brand identity + landing page",
    order: 98,
    prefix: "From",
    priceMin: 410000,
    priceMax: null,
    suffix: null,
    popular: false,
    unlisted: true,
    includes: ["Brand identity", "1 focused page", "Shared launch system"],
    time: "Scoped together",
    excludes: "Copywriting, third-party platform fees",
  },
  {
    slug: "store-brand-bundle",
    group: "builder",
    name: "Brand identity + online store",
    order: 100,
    prefix: "From",
    priceMin: 1100000,
    priceMax: null,
    suffix: null,
    popular: false,
    unlisted: true,
    includes: ["Brand identity", "Online store, up to 10 pages", "Shared launch system"],
    time: "Scoped together",
    excludes: "Copywriting, payment and platform fees",
  },
];

export type EstimatorService = "website" | "branding" | "graphics" | "bundle";

/** What each service can be. Prices come from PACKAGES, so they are never written twice. */
export const ESTIMATOR_KINDS: Record<EstimatorService, string[]> = {
  website: ["landing-page", "business-website", "website-redesign", "ecommerce-custom", "custom-web-app"],
  branding: ["starter-logo", "brand-identity", "full-brand-system", "packaging-design", "company-profile"],
  graphics: ["single-flier", "large-format", "motion-graphic", "campaign-pack"],
  bundle: ["launch-bundle", "website-brand-bundle", "store-brand-bundle"],
};

export type SizeRule = { label: string; included: number; each: number; options: { value: number; label: string }[] };

const PAGE_FEE = 40000;
const sixPages: SizeRule = {
  label: "Number of pages", included: 6, each: PAGE_FEE,
  options: [{ value: 6, label: "Up to 6 pages" }, { value: 10, label: "7–10 pages" }, { value: 15, label: "11–15 pages" }, { value: 25, label: "16–25 pages" }],
};
const tenPages: SizeRule = { ...sixPages, included: 10, options: [{ value: 10, label: "Up to 10 pages" }, ...sixPages.options.slice(2)] };
const designs = (each: number): SizeRule => ({
  label: "Number of designs", included: 1, each,
  options: [{ value: 1, label: "1 design" }, { value: 2, label: "2 designs" }, { value: 3, label: "3 designs" }],
});

/** Size question per package. The first option is always what the package already includes. */
export const SIZE_RULES: Record<string, SizeRule> = {
  "business-website": sixPages,
  "website-redesign": sixPages,
  "website-brand-bundle": sixPages,
  "ecommerce-custom": tenPages,
  "store-brand-bundle": tenPages,
  "custom-web-app": { ...tenPages, label: "Number of screens", each: 80000, options: [{ value: 10, label: "Up to 10 screens" }, { value: 15, label: "11–15 screens" }, { value: 25, label: "16–25 screens" }] },
  "packaging-design": { label: "Number of products", included: 1, each: 90000, options: [{ value: 1, label: "1 product" }, { value: 3, label: "2–3 products" }, { value: 6, label: "4–6 products" }] },
  "company-profile": { label: "Pages or slides", included: 12, each: 7000, options: [{ value: 12, label: "Up to 12" }, { value: 20, label: "13–20" }, { value: 30, label: "21–30" }] },
  "single-flier": designs(25000),
  "large-format": designs(60000),
  "motion-graphic": designs(80000),
  "campaign-pack": { label: "Number of assets", included: 5, each: 25000, options: [{ value: 5, label: "5 assets" }, { value: 10, label: "6–10 assets" }, { value: 15, label: "11–15 assets" }] },
};

/** Design finish, as a share of the package and size price. */
export const FINISHES = [
  { value: "standard", label: "Clean and focused", rate: 0 },
  { value: "custom", label: "Custom layouts and graphics", rate: 0.25 },
  { value: "signature", label: "Signature: original illustration and detail", rate: 0.6 },
] as const;

export const RUSH_RATE = 0.25;

export type AddOn = {
  key: string;
  area: "web" | "brand" | "campaign";
  name: string;
  note: string;
  price: number;
  /** Packages that already include this or cannot use it. */
  notFor?: string[];
  /** Only offered on these packages. */
  onlyFor?: string[];
  /** Words in a brief that suggest it. */
  match?: RegExp;
};

const STORES = ["ecommerce-custom", "store-brand-bundle"];

export const ADD_ONS: AddOn[] = [
  { key: "copywriting", area: "web", name: "Website copywriting", note: "We write the words for your pages.", price: 90000, match: /copywrit|write (the|my|our) (text|content|words)/ },
  { key: "payments", area: "web", name: "Online payments", note: "Customers pay on the site.", price: 150000, notFor: STORES, match: /payment|checkout|pay online/ },
  { key: "booking", area: "web", name: "Booking calendar", note: "Visitors pick a date and time.", price: 120000, match: /booking|appointment|reservation|calendar/ },
  { key: "accounts", area: "web", name: "Customer accounts", note: "Sign-up, login and a private area.", price: 200000, notFor: ["custom-web-app"], match: /\blog ?in\b|account|portal|dashboard|member/ },
  { key: "editing", area: "web", name: "Blog or news you can edit", note: "Post and change content yourself.", price: 100000, match: /\bblog\b|\bnews\b|\bcms\b/ },
  { key: "scroll-film", area: "web", name: "Scroll animation", note: "A homepage that moves as people scroll.", price: 180000, match: /animat|motion|scroll/ },
  { key: "seo", area: "web", name: "SEO setup", note: "Search terms, page titles and Google Search Console.", price: 80000, match: /\bseo\b|google|search engine/ },
  { key: "tracking", area: "web", name: "Analytics and ad tracking", note: "See where enquiries and sales come from.", price: 60000, match: /analytics|tracking|pixel/ },
  { key: "newsletter", area: "web", name: "Newsletter sign-up and emails", note: "Sign-up form and a welcome email.", price: 70000, match: /newsletter|mailing list/ },
  { key: "language", area: "web", name: "Second language", note: "The same pages in another language you supply.", price: 150000, match: /language|french|translat|multilingual/ },
  { key: "products", area: "web", name: "Product loading", note: "We add up to 50 products for you.", price: 80000, onlyFor: STORES, match: /products/ },
  { key: "migration", area: "web", name: "Move old content", note: "Pages and posts carried over from your current site.", price: 90000, onlyFor: ["website-redesign"], match: /migrat|move (my|our|the)/ },

  { key: "naming", area: "brand", name: "Business naming", note: "A shortlist of names before design starts.", price: 100000, match: /naming|need a name/ },
  { key: "concept", area: "brand", name: "Extra concept", note: "One more direction to choose from.", price: 50000 },
  { key: "social-kit", area: "brand", name: "Social media kit", note: "Profile images and post templates.", price: 60000, onlyFor: ["starter-logo"], match: /social media|instagram/ },
  { key: "stationery", area: "brand", name: "Stationery", note: "Business card, letterhead and email signature.", price: 70000, notFor: ["full-brand-system"], match: /business card|letterhead|stationery/ },
  { key: "packaging", area: "brand", name: "Packaging for one product", note: "Print-ready box, bag or label artwork.", price: 120000, notFor: ["packaging-design"], match: /packag|label/ },
  { key: "signage", area: "brand", name: "Shop sign or vehicle artwork", note: "Artwork at final print size.", price: 60000, match: /signage|shop sign|vehicle/ },
  { key: "pattern", area: "brand", name: "Pattern or illustration set", note: "Original artwork to use across the brand.", price: 90000, match: /pattern|illustration/ },
  { key: "logo-motion", area: "brand", name: "Animated logo", note: "A short moving version for video and web.", price: 90000, match: /animated logo|logo animation/ },
  { key: "profile", area: "brand", name: "Company profile", note: "Up to 12 designed pages.", price: 110000, notFor: ["company-profile"], match: /company profile|pitch deck/ },

  { key: "campaign-copy", area: "campaign", name: "Headline and copywriting", note: "We write the message.", price: 25000, match: /copywrit|write (the|my|our)/ },
  { key: "sizes", area: "campaign", name: "Extra size set", note: "Up to 3 more formats from the same design.", price: 20000, match: /\bsizes?\b|formats?/ },
  { key: "retouching", area: "campaign", name: "Photo retouching", note: "Cut-outs and clean-up for up to 5 photos.", price: 25000, match: /retouch|edit (my|our|the) photo/ },
  { key: "campaign-illustration", area: "campaign", name: "Custom illustration", note: "One original drawn or composited image.", price: 60000, match: /illustrat/ },
  { key: "animated", area: "campaign", name: "Animated version", note: "The design moving, for stories and status.", price: 50000, notFor: ["motion-graphic"], match: /animat|motion|video/ },
  { key: "source", area: "campaign", name: "Editable source files", note: "Layered files for your own team.", price: 30000, match: /source file|editable/ },
];

export const ESTIMATOR_SERVICES: { value: EstimatorService; label: string }[] = [
  { value: "website", label: "Website development" },
  { value: "branding", label: "Logo / brand identity" },
  { value: "graphics", label: "Flier / campaign graphics" },
  { value: "bundle", label: "Website + brand bundle" },
];

export const GROUP_LABELS: Record<PackageGroup, string> = {
  web: "Web development",
  brand: "Logo and brand identity",
  campaign: "Flier, poster and social",
  care: "Website care",
  builder: "Bundles",
};

export const DEFAULT_USD_RATE: number | null = null;

/** "₦180,000", for prices inside sentences. */
export function startPrice(slug: string): string {
  return naira(getPackage(slug).priceMin);
}

export function getPackage(slug: string): PackageDef {
  const found = PACKAGES.find((p) => p.slug === slug);
  if (!found) throw new Error(`Unknown package: ${slug}`);
  return found;
}
