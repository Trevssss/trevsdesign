import { Suspense } from 'react';
import Link from 'next/link';
import { SharedEstimator } from '@/components/estimator/SharedEstimator';

export default function EstimatePage() {
  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">Estimate / Job ticket</p>
          <h1 className="display">Price your project before we talk.</h1>
          <p className="lede">Answer one question at a time. Compare four scoped options, copy the job ticket as a link or send it on WhatsApp, and carry your choice into the enquiry form.</p>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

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
