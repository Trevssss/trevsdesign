import { PageHead } from '@/components/PageHead';
import { Suspense } from 'react';
import Link from 'next/link';
import { SharedEstimator } from '@/components/estimator/SharedEstimator';

export default function EstimatePage() {
  return (
    <>
      <PageHead title="Price your project before we talk" lede="Four questions, no email address. You get a planning estimate and four options to compare, and your choice carries into the enquiry form." />

      <section className="section">
        <div className="container">
          <Suspense fallback={<p className="small muted">Loading estimator…</p>}>
            <SharedEstimator />
          </Suspense>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="brass-line" />
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
            <Link href="/pricing" className="text-link">See package prices →</Link>
            <Link href="/contact" className="text-link">Start an enquiry →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
