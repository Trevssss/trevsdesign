/**
 * Pure pricing logic mirrored from the original `site.js` pricing builder and
 * home estimator, using `src/content/packages.ts` as the single source of truth.
 * This module has no React, DOM or network dependencies — easy to unit test.
 */

import { PACKAGES, PRICING_TUNING, BUILDER_PACKAGE_KEYS, type PackageDef } from '../content/packages';

export type BuilderCategory = 'graphics' | 'web';

interface BuilderInputs {
  category: BuilderCategory;
  packageKey: string;
  complexity: string;
  pages?: string;
  timeline: string;
}

interface BuilderResult {
  package: PackageDef | null;
  price: number;
  summary: string[];
  includes: string[];
  exclusions: string;
  serviceSlug: string;
}

/**
 * Pricing builder (pricing.html). Every select change updates price + scope.
 */
export function computePricingBuilder(inputs: BuilderInputs): BuilderResult {
  const { pageCosts, webComplexity, graphicComplexity, rushFee, minWebsite } =
    PRICING_TUNING.builder;

  const { category, packageKey, complexity, timeline } = inputs;
  const pages = inputs.pages ?? '6';
  const rule = PACKAGES.find((p) => p.builderKey === packageKey);

  if (!rule) {
    return {
      package: null,
      price: 0,
      summary: [],
      includes: [],
      exclusions: '',
      serviceSlug: category === 'web' ? 'website' : 'branding',
    };
  }

  let price = rule.priceMin;
  const summaryParts = [rule.name];

  if (category === 'graphics') {
    price += graphicComplexity[complexity as keyof typeof graphicComplexity] ?? 0;
    summaryParts.push(
      complexity === 'simple'
        ? 'Simple scope'
        : `${complexity.charAt(0).toUpperCase()}${complexity.slice(1)} scope`
    );
  } else {
    const pc = pageCosts[pages as keyof typeof pageCosts] ?? 0;
    price += pc + (webComplexity[complexity as keyof typeof webComplexity] ?? 0);
    price = Math.max(price, minWebsite);
    summaryParts.push(pages === '1' ? '1 page' : `${pages} pages`);
    summaryParts.push(
      `${complexity.charAt(0).toUpperCase()}${complexity.slice(1)} complexity`
    );
  }

  if (timeline === 'rush') {
    price += rushFee;
    summaryParts.push('Rush delivery');
  }

  const serviceSlug =
    category === 'web'
      ? 'website'
      : ['single-flier', 'campaign-pack', 'social-retainer'].includes(packageKey)
        ? 'graphics'
        : 'branding';

  const exclusions = rule.builderExclusions ?? rule.excludes;

  return {
    package: rule,
    price,
    summary: summaryParts,
    includes: rule.includes,
    exclusions,
    serviceSlug,
  };
}

/**
 * Home /estimate engine. Chooses service first; no price shown before that.
 * Free-text brief detection: pages, commerce, booking, dashboard, brand, motion.
 */
export interface EstimateInputs {
  service: 'website' | 'branding' | 'graphics' | 'bundle' | null;
  pages?: string;
  complexity?: string;
  timeline: 'normal' | 'rush';
  prompt?: string;
}

export interface EstimateResult {
  base: number;
  service: string;
  serviceLabel: string;
  pages: number;
  complexity: string;
  findings: string[];
  reasonParts: string[];
  options: EstimateOption[];
}

export interface EstimateOption {
  key: string;
  label: string;
  price?: number;
  note: string;
  benefits: string[];
  recommended: boolean;
  factor: number;
}

const pageCosts = PRICING_TUNING.estimator.pageCosts;
const websiteComplexity = PRICING_TUNING.estimator.websiteComplexity;
const brandingComplexity = PRICING_TUNING.estimator.brandingComplexity;
const graphicsComplexity = PRICING_TUNING.estimator.graphicsComplexity;
const bundleComplexity = PRICING_TUNING.estimator.bundleComplexity;
const { rushFee, minWebsite, optionFactors } = PRICING_TUNING.estimator;

export function analysePrompt(
  prompt: string | null,
  currentService: 'website' | 'branding' | 'graphics' | 'bundle'
) {
  const text = (prompt ?? '').toLowerCase();
  const findings: string[] = [];
  let service = currentService;
  let pages = 6;
  let complexity = 'standard';

  if (/(ecommerce|e-commerce|online shop|checkout|payment|store)/.test(text)) {
    service = 'website';
    complexity = 'ecommerce';
    findings.push('commerce or payment flow');
  } else if (/(booking|appointment|calendar|reservation)/.test(text)) {
    complexity = complexity === 'ecommerce' ? complexity : 'advanced';
    findings.push('booking or scheduling');
  } else if (/(dashboard|portal|login|authentication|web app|database)/.test(text)) {
    complexity = complexity === 'ecommerce' ? complexity : 'advanced';
    findings.push('dashboard or account functionality');
  }

  if (/(\blogo\b|\bbrand identity\b|\bbranding\b)/.test(text) && !/(website|web site|landing page|ecommerce|shop)/.test(text)) {
    service = 'branding';
    findings.push('brand identity');
  } else if (/(\bflier\b|\bflyer\b|\bposter\b|\bsocial media\b|\bcampaign\b)/.test(text) && !/(website|web site|landing page)/.test(text)) {
    service = 'graphics';
    findings.push('campaign graphic');
  } else if (/(\bbrand\b|\blogo\b)/.test(text) && /(website|web site|landing page)/.test(text)) {
    service = 'bundle';
    findings.push('brand and website bundle');
  }

  const pageMatch = text.match(/(\d{1,2})\s*(?:pages?|screens?)/);
  if (pageMatch) {
    const detectedPages = Number(pageMatch[1]);
    pages = detectedPages <= 1 ? 1 : detectedPages <= 3 ? 3 : detectedPages <= 6 ? 6 : detectedPages <= 10 ? 10 : 12;
    findings.push(`${detectedPages} page${detectedPages === 1 ? '' : 's'} mentioned`);
  } else if (/(one page|single page|landing page)/.test(text)) {
    pages = 1;
    findings.push('single-page scope');
  }

  if (/(\bmotion\b|\banimation\b|\banimated\b)/.test(text)) {
    complexity = complexity === 'ecommerce' ? complexity : 'advanced';
    findings.push('motion or animation');
  }

  if (/(\benterprise\b|\bbespoke\b|\bcustom system\b)/.test(text)) {
    complexity = 'ecommerce';
    findings.push('bespoke system');
  }

  return { service, pages, complexity, findings };
}

export function calculateBase(
  service: string,
  pages: number,
  complexity: string,
  timeline: 'normal' | 'rush'
): number {
  const pageKey = String(pages) as keyof typeof pageCosts;
  const pageCost = pageCosts[pageKey] ?? 0;
  const rushCost = timeline === 'rush' ? rushFee : 0;

  let base = 0;
  switch (service) {
    case 'website':
      base = 85000 + pageCost + (websiteComplexity[complexity as keyof typeof websiteComplexity] ?? 0) + rushCost;
      break;
    case 'branding':
      base = 35000 + (brandingComplexity[complexity as keyof typeof brandingComplexity] ?? 0) + rushCost;
      break;
    case 'graphics':
      base = 10000 + (graphicsComplexity[complexity as keyof typeof graphicsComplexity] ?? 0) + rushCost;
      break;
    case 'bundle':
      base = 110000 + pageCost + (bundleComplexity[complexity as keyof typeof bundleComplexity] ?? 0) + rushCost;
      break;
    default:
      base = 0;
  }

  if ((service === 'website' || service === 'bundle') && base < minWebsite) {
    base = minWebsite;
  }
  return Math.ceil(base / 1000) * 1000;
}

export const ESTIMATOR_OPTION_DATA: EstimateOption[] = [
  {
    key: 'essential',
    label: 'Essential',
    factor: 0.82,
    note: 'A focused, affordable starting point.',
    benefits: ['Core scope only', 'One revision round', 'Standard delivery'],
    recommended: false,
  },
  {
    key: 'lean',
    label: 'Lean & focused',
    factor: 0.92,
    note: 'A little more polish without excess.',
    benefits: ['Core scope', 'Two revision rounds', 'Basic launch support'],
    recommended: false,
  },
  {
    key: 'recommended',
    label: 'Recommended',
    factor: 1,
    note: 'The strongest balance of scope and value.',
    benefits: ['Full agreed scope', 'Two revision rounds', 'SEO / handover basics'],
    recommended: true,
  },
  {
    key: 'premium',
    label: 'Premium',
    factor: 1.28,
    note: 'More polish, depth and launch support.',
    benefits: ['Expanded interactions', 'Three revision rounds', 'Priority handover'],
    recommended: false,
  },
] as const;

export function renderOptions(base: number, service: string): EstimateOption[] {
  const isWebsite = service === 'website' || service === 'bundle';
  return ESTIMATOR_OPTION_DATA.map((option) => {
    const price = isWebsite
      ? Math.max(minWebsite, Math.ceil(base * option.factor / 1000) * 1000)
      : Math.ceil(base * option.factor / 1000) * 1000;
    return { ...option, price };
  });
}

export const ESTIMATOR_SERVICES = [
  { value: 'website', label: 'Website development' },
  { value: 'branding', label: 'Logo / brand identity' },
  { value: 'graphics', label: 'Flier / campaign graphics' },
  { value: 'bundle', label: 'Website + brand bundle' },
] as const;

export const serviceLabels: Record<string, string> = {
  website: 'Website development',
  branding: 'Brand identity',
  graphics: 'Campaign graphics',
  bundle: 'Website + brand bundle',
};

export function serviceLabel(value: string): string {
  return serviceLabels[value] ?? value;
}

export function builderPackageKeys(category: BuilderCategory): string[] {
  return BUILDER_PACKAGE_KEYS[category];
}

export function packageForKey(slug: string): PackageDef | undefined {
  return PACKAGES.find((p) => p.slug === slug || p.builderKey === slug);
}
