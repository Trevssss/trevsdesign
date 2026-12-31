/**
 * Pure pricing logic. Every number comes from src/content/packages.ts.
 * No React, DOM or network dependencies, so it is easy to unit test.
 */
import {
  ADD_ONS, ESTIMATOR_KINDS, ESTIMATOR_SERVICES, FINISHES, RUSH_RATE, SIZE_RULES, getPackage,
  type AddOn, type EstimatorService,
} from '../content/packages';

export type Timeline = 'normal' | 'rush';

export interface Scope {
  service: EstimatorService;
  kind: string;
  size: number;
  finish: string;
  addOns: string[];
  timeline: Timeline;
}

export interface EstimateLine { label: string; amount: number }
export interface Estimate { lines: EstimateLine[]; total: number }

const AREAS: Record<EstimatorService, AddOn['area'][]> = {
  website: ['web'], branding: ['brand'], graphics: ['campaign'], bundle: ['web', 'brand'],
};

export function addOnsFor(service: EstimatorService, kind: string): AddOn[] {
  return ADD_ONS.filter((a) =>
    AREAS[service].includes(a.area) && !a.notFor?.includes(kind) && (!a.onlyFor || a.onlyFor.includes(kind)));
}

/** Makes any scope valid: unknown or unavailable choices fall back to what the package includes. */
export function normaliseScope(input: Partial<Scope> & { service: EstimatorService }): Scope {
  const kinds = ESTIMATOR_KINDS[input.service];
  const kind = input.kind && kinds.includes(input.kind) ? input.kind : kinds[0];
  const rule = SIZE_RULES[kind];
  const size = rule ? (rule.options.find((o) => o.value === input.size)?.value ?? rule.included) : 1;
  const available = addOnsFor(input.service, kind).map((a) => a.key);
  return {
    service: input.service,
    kind,
    size,
    finish: FINISHES.find((f) => f.value === input.finish)?.value ?? 'standard',
    addOns: available.filter((k) => input.addOns?.includes(k)),
    timeline: input.timeline === 'rush' ? 'rush' : 'normal',
  };
}

const round = (n: number) => Math.ceil(n / 1000) * 1000;

export function calculateEstimate(input: Scope): Estimate {
  const scope = normaliseScope(input);
  const pkg = getPackage(scope.kind);
  const lines: EstimateLine[] = [{ label: pkg.name, amount: pkg.priceMin }];

  const rule = SIZE_RULES[scope.kind];
  if (rule && scope.size > rule.included) {
    const option = rule.options.find((o) => o.value === scope.size)!;
    lines.push({ label: option.label, amount: (scope.size - rule.included) * rule.each });
  }

  const core = lines.reduce((sum, l) => sum + l.amount, 0);
  const finish = FINISHES.find((f) => f.value === scope.finish)!;
  if (finish.rate) lines.push({ label: finish.label.split(':')[0], amount: round(core * finish.rate) });

  for (const addOn of ADD_ONS) if (scope.addOns.includes(addOn.key)) lines.push({ label: addOn.name, amount: addOn.price });

  const subtotal = lines.reduce((sum, l) => sum + l.amount, 0);
  if (scope.timeline === 'rush') lines.push({ label: 'Rush delivery', amount: round(subtotal * RUSH_RATE) });

  return { lines, total: lines.reduce((sum, l) => sum + l.amount, 0) };
}

/** Extras a written brief mentions. The visitor decides whether to add them. */
export function suggestAddOns(brief: string, service: EstimatorService, kind: string): AddOn[] {
  const text = brief.toLowerCase();
  return addOnsFor(service, kind).filter((a) => a.match?.test(text));
}

export interface EstimateOption {
  key: string;
  label: string;
  note: string;
  benefits: string[];
  recommended: boolean;
  price: number;
}

const OPTIONS = [
  { key: 'scoped', label: 'As scoped', factor: 1, note: 'Everything on your ticket.', benefits: ['Full ticket scope', 'Revision rounds in the package'], recommended: false },
  { key: 'plus', label: 'Plus', factor: 1.15, note: 'More room to refine the work.', benefits: ['Full ticket scope', 'One extra revision round', 'Recorded handover walkthrough'], recommended: true },
  { key: 'priority', label: 'Priority', factor: 1.35, note: 'More of our time, sooner.', benefits: ['Full ticket scope', 'Two extra revision rounds', 'First place in the work queue', 'Handover call with Trevor'], recommended: false },
];

export function renderOptions(total: number): EstimateOption[] {
  return OPTIONS.map(({ factor, ...option }) => ({ ...option, price: round(Math.round(total * factor)) }));
}

export function serviceLabel(value: string): string {
  return ESTIMATOR_SERVICES.find((s) => s.value === value)?.label ?? value;
}
