export default function Loading() {
  return (
    <section className="section section--tight" aria-busy="true" aria-live="polite">
      <div className="container" style={{ minHeight: '46vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
        <span className="registration-spinner" aria-hidden="true" />
        <h1 className="display" style={{ maxWidth: '16ch' }}>Pasting it up</h1>
        <p className="lede">Your page will be here in a moment.</p>
      </div>
    </section>
  );
}
