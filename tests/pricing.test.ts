/**
 * tests/pricing.test.ts
 * Pure unit tests for the pricing builder and estimator. Mirrors old site.js
 * behaviour using src/content/packages.ts as the source of truth.
 * Run: npm test  (tsx --test tests/*.test.ts)
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { computePricingBuilder, analysePrompt, calculateBase, renderOptions, packageForKey, builderPackageKeys } from '../src/lib/pricing';

describe('pricing builder', () => {
  it('computes a web package price', () => {
    const r = computePricingBuilder({ category: 'web', packageKey: 'business-site', pages: '6', complexity: 'standard', timeline: 'normal' });
    assert.strictEqual(r.package?.name, 'Business website');
    assert.strictEqual(r.price, 200000 + 55000 + 35000);
    assert.ok(r.summary.includes('6 pages'));
    assert.ok(r.summary.includes('Standard complexity'));
  });

  it('applies rush fee', () => {
    const normal = computePricingBuilder({ category: 'web', packageKey: 'landing-page', pages: '1', complexity: 'simple', timeline: 'normal' });
    const rush = computePricingBuilder({ category: 'web', packageKey: 'landing-page', pages: '1', complexity: 'simple', timeline: 'rush' });
    assert.strictEqual(rush.price, normal.price + 30000);
  });

  it('enforces website minimum of 85000', () => {
    const r = computePricingBuilder({ category: 'web', packageKey: 'landing-page', pages: '1', complexity: 'simple', timeline: 'normal' });
    assert.ok(r.price >= 85000);
  });

  it('computes a graphics package price', () => {
    const r = computePricingBuilder({ category: 'graphics', packageKey: 'brand-identity', complexity: 'standard', timeline: 'normal' });
    assert.strictEqual(r.package?.name, 'Brand identity');
    assert.strictEqual(r.price, 90000 + 20000);
  });

  it('maps package keys', () => {
    assert.ok(builderPackageKeys('web').includes('landing-page'));
    assert.ok(builderPackageKeys('graphics').includes('brand-identity'));
    assert.strictEqual(packageForKey('landing-page')?.slug, 'landing-page');
  });
});

describe('estimator', () => {
  it('detects commerce keyword and sets ecommerce complexity', () => {
    const a = analysePrompt('I need an online shop with checkout', 'website');
    assert.strictEqual(a.service, 'website');
    assert.strictEqual(a.complexity, 'ecommerce');
    assert.ok(a.findings.includes('commerce or payment flow'));
  });

  it('detects page count in brief', () => {
    const a = analysePrompt('I need a 3 page website', 'website');
    assert.strictEqual(a.pages, 3);
    assert.ok(a.findings.includes('3 pages mentioned'));
  });

  it('never prices below 85000 for websites', () => {
    const base = calculateBase('website', 1, 'simple', 'normal');
    assert.ok(base >= 85000);
  });

  it('renders four options with recommended flag', () => {
    const base = 200000;
    const opts = renderOptions(base, 'website');
    assert.strictEqual(opts.length, 4);
    const rec = opts.find((o) => o.recommended);
    assert.ok(rec);
    assert.strictEqual(rec.price, base);
  });
});
