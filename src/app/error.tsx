'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="section section--tight">
      <div className="container" style={{ minHeight: '50vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
        <p className="eyebrow" style={{ margin: 0 }}>Something jammed</p>
        <h1 className="display" style={{ maxWidth: '16ch' }}>The machine hit a snag.</h1>
        <p className="lede">Nothing you typed was lost. Try again, or message us on WhatsApp and we will pick it up from there.</p>
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          <button type="button" className="button button--primary" onClick={() => reset()}>Try again</button>
          <Link href="/" className="button button--ghost">Go home</Link>
          <a className="button button--ghost" href="https://wa.me/2348144438584" target="_blank" rel="noopener noreferrer">WhatsApp 0814 443 8584</a>
        </div>
      </div>
    </section>
  );
}
