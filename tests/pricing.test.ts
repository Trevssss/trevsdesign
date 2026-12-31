/** Pricing rules. Run: npm test */
import { describe, it } from 'node:test';
import assert from 'node:assert';
import { addOnsFor, calculateEstimate, normaliseScope, renderOptions, suggestAddOns, type Scope } from '../src/lib/pricing';
import { ADD_ONS, ESTIMATOR_KINDS, ESTIMATOR_SERVICES, FINISHES, PACKAGES, SIZE_RULES, getPackage } from '../src/content/packages';

const site = (patch: Partial<Scope> = {}): Scope => ({ service: 'website', kind: 'business-website', size: 6, finish: 'standard', addOns: [], timeline: 'normal', ...patch });

describe('estimate', () => {
  it('starts every package at its listed price', () => {
    for (const { value } of ESTIMATOR_SERVICES) for (const kind of ESTIMATOR_KINDS[value]) {
      assert.strictEqual(calculateEstimate(normaliseScope({ service: value, kind })).total, getPackage(kind).priceMin, kind);
    }
  });
  it('charges for pages beyond the package', () => {
    assert.strictEqual(calculateEstimate(site({ size: 10 })).total, 450000 + 4 * 40000);
  });
  it('adds finish, extras, then rush on everything', () => {
    const e = calculateEstimate(site({ size: 10, finish: 'custom', addOns: ['booking', 'seo'], timeline: 'rush' }));
    const beforeRush = 610000 + 153000 + 120000 + 80000; // 25% of 610,000 is 152,500, rounded up
    assert.strictEqual(e.total, beforeRush + 241000);
  });
  it('raises the price for every size, finish and extra', () => {
    for (const { value: service } of ESTIMATOR_SERVICES) for (const kind of ESTIMATOR_KINDS[service]) {
      const base = normaliseScope({ service, kind });
      let last = calculateEstimate(base).total;
      for (const o of SIZE_RULES[kind]?.options.slice(1) ?? []) {
        const t = calculateEstimate({ ...base, size: o.value }).total;
        assert.ok(t > last, `${kind} ${o.label}`); last = t;
      }
      for (const f of FINISHES.slice(1)) assert.ok(calculateEstimate({ ...base, finish: f.value }).total > getPackage(kind).priceMin);
      for (const a of addOnsFor(service, kind)) assert.strictEqual(calculateEstimate({ ...base, addOns: [a.key] }).total, getPackage(kind).priceMin + a.price);
    }
  });
  it('lines always add up to the total', () => {
    const e = calculateEstimate(site({ finish: 'signature', addOns: ADD_ONS.map((a) => a.key), timeline: 'rush' }));
    assert.strictEqual(e.lines.reduce((s, l) => s + l.amount, 0), e.total);
  });
  it('drops extras that do not fit the chosen package', () => {
    assert.deepStrictEqual(normaliseScope(site({ kind: 'ecommerce-custom', addOns: ['payments', 'products', 'nonsense'] })).addOns, ['products']);
    assert.strictEqual(normaliseScope({ service: 'website', kind: 'nope', size: 99, finish: 'x' }).kind, 'landing-page');
  });
  it('bundles cost less than the two packages apart', () => {
    const p = (s: string) => getPackage(s).priceMin;
    assert.ok(p('launch-bundle') < p('brand-identity') + p('landing-page'));
    assert.ok(p('website-brand-bundle') < p('brand-identity') + p('business-website'));
    assert.ok(p('store-brand-bundle') < p('brand-identity') + p('ecommerce-custom'));
  });
  it('options never go below the ticket', () => {
    assert.deepStrictEqual(renderOptions(200000).map((o) => o.price), [200000, 230000, 270000]);
  });
});

describe('data', () => {
  it('has unique slugs and keys, and rules that point at real packages', () => {
    assert.strictEqual(new Set(PACKAGES.map((p) => p.slug)).size, PACKAGES.length);
    assert.strictEqual(new Set(ADD_ONS.map((a) => a.key)).size, ADD_ONS.length);
    for (const a of ADD_ONS) for (const s of [...(a.notFor ?? []), ...(a.onlyFor ?? [])]) getPackage(s);
    for (const [slug, r] of Object.entries(SIZE_RULES)) { getPackage(slug); assert.strictEqual(r.options[0].value, r.included); }
  });
});

describe('brief', () => {
  it('suggests extras it mentions and nothing for an empty brief', () => {
    const keys = suggestAddOns('A site with booking and a newsletter', 'website', 'business-website').map((a) => a.key);
    assert.deepStrictEqual(keys, ['booking', 'newsletter']);
    assert.deepStrictEqual(suggestAddOns('', 'website', 'business-website'), []);
  });
});
