/**
 * Single source of truth for every public price.
 * /admin/packages writes numeric overrides to Supabase (table: packages).
 * Defaults below are used when Supabase is not connected or a row is missing.
 *
 * Old site.js pricing keys are kept in `builderKey` so the pricing builder and
 * estimator continue to behave exactly like the original code.
 */

export type PackageGroup = "web" | "brand" | "campaign" | "care" | "builder";
export type BuilderCategory = "graphics" | "web";

export type PackageDef = {
  slug: string;
  builderKey?: string;
  group: PackageGroup;
  builderCategory?: BuilderCategory;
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
  /** Extra exclusions sentence shown in the pricing builder result (from old site.js). */
  builderExclusions?: string;
  /** Hide from public package tables (still usable by the builder). */
  unlisted?: boolean;
};

export const PACKAGES: PackageDef[] = [
  // Web
  {
    slug: "landing-page",
    builderKey: "landing-page",
    group: "web",
    builderCategory: "web",
    name: "Landing page",
    order: 1,
    prefix: "From",
    priceMin: 85000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["1 focused page", "Responsive build", "Basic SEO structure", "Handover checklist", "2 revision rounds"],
    time: "2–3 weeks",
    excludes: "Copywriting, custom integrations",
    builderExclusions: "No CMS, copywriting, custom integrations or extra pages.",
  },
  {
    slug: "business-website",
    builderKey: "business-site",
    group: "web",
    builderCategory: "web",
    name: "Business website",
    order: 2,
    prefix: "From",
    priceMin: 200000,
    priceMax: null,
    suffix: null,
    popular: true,
    includes: ["Up to 6 pages", "CMS-ready structure", "Responsive build", "Basic SEO structure", "Handover checklist", "2 revision rounds"],
    time: "3–5 weeks",
    excludes: "Third-party platform fees",
    builderExclusions: "No copywriting, e-commerce, complex integrations or third-party fees.",
  },
  {
    slug: "ecommerce-custom",
    builderKey: "ecommerce",
    group: "web",
    builderCategory: "web",
    name: "E-commerce or custom",
    order: 3,
    prefix: "From",
    priceMin: 450000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["Discovery + architecture", "Custom functionality", "Responsive build", "Basic SEO structure", "Handover checklist", "3 revision rounds"],
    time: "6–10 weeks",
    excludes: "Payment and hosting fees",
    builderExclusions: "No payment-provider fees, platform subscriptions or ongoing support.",
  },

  // Brand
  {
    slug: "starter-logo",
    builderKey: "starter-logo",
    group: "brand",
    builderCategory: "graphics",
    name: "Starter logo",
    order: 4,
    prefix: "From",
    priceMin: 35000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["2 concepts", "2 revision rounds", "PNG + vector files"],
    time: "7–10 days",
    excludes: "Full guidelines, stationery",
    builderExclusions: "No full brand guide, stationery or extensive rollout.",
  },
  {
    slug: "brand-identity",
    builderKey: "brand-identity",
    group: "brand",
    builderCategory: "graphics",
    name: "Brand identity",
    order: 5,
    prefix: "From",
    priceMin: 90000,
    priceMax: null,
    suffix: null,
    popular: true,
    includes: ["3 concepts", "2 revision rounds", "Colour + typography system", "Mini guide + social kit"],
    time: "2–3 weeks",
    excludes: "Packaging production",
    builderExclusions: "No packaging production, custom illustration or unlimited rollout assets.",
  },
  {
    slug: "full-brand-system",
    builderKey: "full-brand",
    group: "brand",
    builderCategory: "graphics",
    name: "Full brand system",
    order: 6,
    prefix: "From",
    priceMin: 200000,
    priceMax: null,
    suffix: null,
    popular: false,
    includes: ["3–4 concepts", "3 revision rounds", "Complete guidelines", "Stationery + mock-ups"],
    time: "3–4 weeks",
    excludes: "Physical production",
    builderExclusions: "No physical printing, packaging manufacture or ongoing monthly design.",
  },

  // Campaign
  {
    slug: "single-flier",
    builderKey: "single-flier",
    group: "campaign",
    builderCategory: "graphics",
    name: "Single flier",
    order: 7,
    prefix: null,
    priceMin: 10000,
    priceMax: 20000,
    suffix: null,
    popular: false,
    includes: ["1 concept", "2 revision rounds", "Print + social export"],
    time: "3–5 days",
    excludes: "Copywriting, complex illustration",
    builderExclusions: "No copywriting, complex illustration or extra format variants.",
  },
  {
    slug: "campaign-pack",
    builderKey: "campaign-pack",
    group: "campaign",
    builderCategory: "graphics",
    name: "Campaign pack",
    order: 8,
    prefix: "From",
    priceMin: 50000,
    priceMax: null,
    suffix: null,
    popular: true,
    includes: ["5–10 assets", "2 revision rounds", "Print + social sizes"],
    time: "7–14 days",
    excludes: "Paid media management",
    builderExclusions: "No ad management, photography or unlimited variations.",
  },
  {
    slug: "social-retainer",
    builderKey: "social-retainer",
    group: "campaign",
    builderCategory: "graphics",
    name: "Social retainer",
    order: 9,
    prefix: "From",
    priceMin: 80000,
    priceMax: null,
    suffix: "/month",
    popular: false,
    includes: ["Monthly content plan", "Agreed asset volume", "1 revision round per batch", "Priority scheduling"],
    time: "Monthly",
    excludes: "Community management, ad spend",
    builderExclusions: "No community management, paid ads or publishing.",
  },

  // Care
  {
    slug: "care",
    group: "care",
    name: "Care",
    order: 10,
    prefix: null,
    priceMin: 25000,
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
    priceMin: 50000,
    priceMax: null,
    suffix: "/month",
    popular: false,
    includes: ["Everything in Care", "SEO fixes", "Reports", "Priority support"],
    time: "Monthly",
    excludes: "Domain and hosting",
  },

  // Builder-only (not shown on public package tables, used by the pricing builder)
  {
    slug: "website-brand-bundle",
    builderKey: "website-bundle",
    group: "builder",
    builderCategory: "web",
    name: "Website + Brand Bundle",
    order: 99,
    prefix: "From",
    priceMin: 280000,
    priceMax: null,
    suffix: null,
    popular: false,
    unlisted: true,
    includes: ["Coordinated brand direction", "Up to 6 website pages", "Responsive build", "Social profile kit", "Shared launch system"],
    time: "Scoped together",
    excludes: "Copywriting, packaging production, third-party platform fees",
    builderExclusions: "No copywriting, packaging production or third-party platform fees.",
  },
];

/** Multipliers and fees from the old site.js pricing builder + home estimator. */
export const PRICING_TUNING = {
  /** Pricing builder (pricing.html) */
  builder: {
    graphicComplexity: { simple: 0, standard: 20000, advanced: 50000, bespoke: 90000 },
    webComplexity: { simple: 0, standard: 35000, advanced: 90000, ecommerce: 180000 },
    pageCosts: { "1": 0, "3": 25000, "6": 55000, "10": 95000, "12": 145000 },
    rushFee: 30000,
    minWebsite: 85000,
  },
  /** Home /estimate engine (home estimator in old site.js) */
  estimator: {
    websiteBase: 85000,
    brandingBase: 35000,
    graphicsBase: 10000,
    bundleBase: 110000,
    pageCosts: { "1": 0, "3": 25000, "6": 55000, "10": 95000, "12": 145000 },
    websiteComplexity: { simple: 0, standard: 35000, advanced: 90000, ecommerce: 180000 },
    brandingComplexity: { simple: 0, standard: 25000, advanced: 55000, bespoke: 90000, ecommerce: 90000 },
    graphicsComplexity: { simple: 0, standard: 20000, advanced: 40000, bespoke: 70000, ecommerce: 70000 },
    bundleComplexity: { simple: 0, standard: 30000, advanced: 70000, bespoke: 150000, ecommerce: 150000 },
    rushFee: 30000,
    minWebsite: 85000,
    optionFactors: { essential: 0.82, lean: 0.92, recommended: 1, premium: 1.28 },
  },
} as const;

export const PAGE_OPTIONS = [
  { value: "1", label: "1 page" },
  { value: "3", label: "2–3 pages" },
  { value: "6", label: "4–6 pages" },
  { value: "10", label: "7–10 pages" },
  { value: "12", label: "11+ pages" },
] as const;

export const WEB_COMPLEXITY_OPTIONS = [
  { value: "simple", label: "Simple / content-led" },
  { value: "standard", label: "Standard / conversion-led" },
  { value: "advanced", label: "Advanced / integrations" },
  { value: "ecommerce", label: "E-commerce / custom system" },
] as const;

export const GRAPHIC_COMPLEXITY_OPTIONS = [
  { value: "simple", label: "Simple / focused" },
  { value: "standard", label: "Standard / multi-format" },
  { value: "advanced", label: "Advanced / campaign system" },
  { value: "bespoke", label: "Bespoke / full rollout" },
] as const;

export const TIMELINE_OPTIONS = [
  { value: "normal", label: "Normal delivery" },
  { value: "rush", label: "Rush delivery" },
] as const;

export const ESTIMATOR_SERVICES = [
  { value: "website", label: "Website development" },
  { value: "branding", label: "Logo / brand identity" },
  { value: "graphics", label: "Flier / campaign graphics" },
  { value: "bundle", label: "Website + brand bundle" },
] as const;

export const GROUP_LABELS: Record<PackageGroup, string> = {
  web: "Web development",
  brand: "Logo and brand identity",
  campaign: "Flier, poster and social",
  care: "Website care",
  builder: "Bundles",
};

/** Package slugs that belong to a builder category, in the old code's order. */
export const BUILDER_PACKAGE_KEYS: Record<BuilderCategory, string[]> = {
  graphics: ["starter-logo", "brand-identity", "full-brand", "single-flier", "campaign-pack", "social-retainer"],
  web: ["landing-page", "business-site", "ecommerce", "website-bundle"],
};

export const DEFAULT_USD_RATE: number | null = null;
