'use client';

import { PageHead } from '@/components/PageHead';
import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { ADD_ONS, PACKAGES, RUSH_RATE, startPrice } from '@/content/packages';
import { packagePriceText, naira } from '@/lib/money';
import { SharedEstimator } from '@/components/estimator/SharedEstimator';

const GROUPS: { key: string; label: string; note: string }[] = [
  { key: 'web', label: 'Website', note: 'Fast, clear websites that make the next action obvious.' },
  { key: 'brand', label: 'Brand identity', note: 'A mark and system that feel like yours.' },
  { key: 'campaign', label: 'Campaign graphics', note: 'Campaign assets people notice and act on.' },
  { key: 'care', label: 'Website care', note: 'Ongoing support so the site stays healthy after launch.' },
];

const EXTRA_GROUPS = [
  { area: 'web', label: 'For websites' },
  { area: 'brand', label: 'For brands' },
  { area: 'campaign', label: 'For campaigns' },
] as const;

export default function PricingPage() {
  const [open, setOpen] = useState<string | null>(null);
  const [showEstimator, setShowEstimator] = useState(false);
  const visiblePackages = useMemo(() => PACKAGES.filter((p) => !p.unlisted).sort((a, b) => a.order - b.order), []);

  return (
    <>
      <PageHead title="Every starting price, on the wall" lede="Open a row to see what is included and what is not. We confirm the final scope and timeline after a short discovery call." />

      <section className="section">
        <div className="container">
          {GROUPS.map((group) => {
            const items = visiblePackages.filter((p) => p.group === group.key);
            if (!items.length) return null;
            return (
              <div key={group.key} className="price-group reveal">
                <div className="price-group-head">
                  <h2>{group.label}</h2>
                  <p className="muted">{group.note}</p>
                </div>
                <div className="price-list">
                  {items.map((pkg) => {
                    const isOpen = open === pkg.slug;
                    return (
                      <div key={pkg.slug} className={`price-row-wrap${isOpen ? ' is-open' : ''}`}>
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
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>Extras</h2>
          <p className="lede">Add any of these to a package. Each one is a fixed price.</p>
          <div className="extra-list">
            {EXTRA_GROUPS.map((g) => (
              <div key={g.area}>
                <h3>{g.label}</h3>
                <ul>
                  {ADD_ONS.filter((a) => a.area === g.area).map((a) => <li key={a.key}><span>{a.name}</span><strong>{naira(a.price)}</strong></li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 'var(--space-5)' }}>Website work starts at {startPrice('landing-page')}. Rush delivery adds {RUSH_RATE * 100}%. Web + brand bundles get a modest discount when scoped together.</p>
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
            <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>Price your project before we talk.</h2>
            <Suspense fallback={<p className="small muted">Loading estimator…</p>}>
              <SharedEstimator compact />
            </Suspense>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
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
