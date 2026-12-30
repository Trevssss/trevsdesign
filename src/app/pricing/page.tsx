'use client';

import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { PACKAGES } from '@/content/packages';
import { packagePriceText, naira } from '@/lib/money';
import { SharedEstimator } from '@/components/estimator/SharedEstimator';
import { CropMarks } from '@/components/shell/ShellEnhancements';

const GROUPS: { key: string; label: string; note: string }[] = [
  { key: 'web', label: 'Website', note: 'Fast, clear websites that make the next action obvious.' },
  { key: 'brand', label: 'Brand identity', note: 'A mark and system that feel like yours.' },
  { key: 'campaign', label: 'Campaign graphics', note: 'Campaign assets people notice and act on.' },
  { key: 'care', label: 'Website care', note: 'Ongoing support so the site stays healthy after launch.' },
];

export default function PricingPage() {
  const [open, setOpen] = useState<string | null>(null);
  const [showEstimator, setShowEstimator] = useState(false);
  const visiblePackages = useMemo(() => PACKAGES.filter((p) => !p.unlisted), []);

  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">Pricing / Proof list</p>
          <h1 className="display">Choose your service. Build your price.</h1>
          <p className="lede">Every starting price is below. Open a row for scope and exclusions, or use the job ticket to price your own combination. Final scope and timelines are confirmed after a short discovery call.</p>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {GROUPS.map((group) => {
            const items = visiblePackages.filter((p) => p.group === group.key);
            if (!items.length) return null;
            return (
              <div key={group.key} className="price-group reveal">
                <div className="price-group-head">
                  <p className="eyebrow" style={{ marginBottom: 'var(--space-1)' }}>{group.label}</p>
                  <p className="small muted" style={{ margin: 0 }}>{group.note}</p>
                </div>
                <div className="price-list">
                  {items.map((pkg) => {
                    const isOpen = open === pkg.slug;
                    return (
                      <div key={pkg.slug} className={`price-row-wrap${isOpen ? ' is-open' : ''}`}>
                        {isOpen && <CropMarks />}
                        <button
                          type="button"
                          className="price-row"
                          onClick={() => setOpen(isOpen ? null : pkg.slug)}
                          aria-expanded={isOpen}
                          aria-controls={`pkg-${pkg.slug}`}
                        >
                          <span className="price-name">{pkg.name}</span>
                          <span className="price-price">{packagePriceText(pkg)}</span>
                          <span className="price-time">{pkg.time}</span>
                          <span className="price-toggle" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                        </button>
                        {isOpen && (
                          <div id={`pkg-${pkg.slug}`} className="price-expand">
                            <ul className="check-list" style={{ marginBottom: 'var(--space-3)' }}>
                              {pkg.includes.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                            <p className="small muted" style={{ marginBottom: 'var(--space-4)' }}><strong style={{ color: 'var(--color-text)' }}>Not included:</strong> {pkg.excludes}</p>
                            <Link href={`/contact?service=${pkg.group === 'brand' ? 'branding' : pkg.group === 'campaign' ? 'graphics' : pkg.group === 'web' ? 'website' : pkg.group}&package=${encodeURIComponent(pkg.slug)}&estimate=${pkg.priceMin}&option=${encodeURIComponent(pkg.name)}`} className="text-link">
                              Continue with {pkg.name} →
                            </Link>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <p className="small muted" style={{ marginTop: 'var(--space-5)' }}>Website work starts at {naira(85000)}. Rush delivery adds {naira(30000)}. Web + brand bundles get a modest discount when scoped together.</p>
          <div className="cta-row">
            <button type="button" className="button button--primary" onClick={() => setShowEstimator((v) => !v)} aria-expanded={showEstimator}>
              {showEstimator ? 'Hide job ticket' : 'Build your price with the job ticket'}
            </button>
            <Link href="/estimate" className="text-link">Open full estimator →</Link>
          </div>
        </div>
      </section>

      {showEstimator && (
        <section className="section" style={{ background: 'var(--color-surface-raised)', borderBlock: '1px solid var(--color-border)' }}>
          <div className="container">
            <p className="eyebrow">Job ticket / Shared with home</p>
            <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>Price your project before we talk.</h2>
            <Suspense fallback={<p className="small muted">Loading estimator…</p>}>
              <SharedEstimator compact />
            </Suspense>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <p className="eyebrow">How we price</p>
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>Scope is agreed before the clock starts.</h2>
          <p className="lede">We price the outcome, not the number of minutes. Every proposal names the deliverables, revision rounds, timeline and exclusions.</p>
          <div className="values-list">
            <div className="value-row"><span className="value-name">50% to begin</span><p className="value-body">Work starts after the first half is paid. The balance is due before final files or launch.</p></div>
            <div className="value-row"><span className="value-name">Focused revisions</span><p className="value-body">Revision rounds refine the approved direction. New concepts or added deliverables are quoted separately.</p></div>
            <div className="value-row"><span className="value-name">Small bundle savings</span><p className="value-body">Web + brand bundles receive a modest discount when the scope is agreed together.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
