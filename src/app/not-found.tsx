import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section section--tight">
      <div className="container" style={{ minHeight: '50vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <p className="eyebrow">Page not found</p>
        <h1 className="display">This page isn’t in the gallery.</h1>
        <p className="lede">The link may be old, or the page may have moved.</p>
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          <Link href="/" className="button button--primary">Go home</Link>
          <Link href="/contact" className="button button--ghost">Get a quote</Link>
        </div>
      </div>
    </section>
  );
}
