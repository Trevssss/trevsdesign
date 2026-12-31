import { Gear } from '@/components/machine/Gear';

export default function Loading() {
  return (
    <section className="section section--tight" aria-busy="true" aria-live="polite">
      <div className="container" style={{ minHeight: '46vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
        <Gear size={44} teeth={12} className="state-gear" />
        <p className="eyebrow" style={{ margin: 0 }}>The machine is running</p>
        <h1 className="display" style={{ maxWidth: '16ch' }}>Setting the type in place.</h1>
        <p className="lede">This page will appear in a moment.</p>
      </div>
    </section>
  );
}
