import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getService, SERVICE_DETAILS } from '@/content/services';
import { BUTTON } from '@/components/ui';

type Props = { params: Promise<{ type: string }> };

export function generateStaticParams() {
  return SERVICE_DETAILS.map((s) => ({ type: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type } = await params;
  const service = getService(type as any);
  if (!service) return {};
  return { title: service.title, description: service.lede };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { type } = await params;
  const service = getService(type as any);
  if (!service) notFound();

  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">{service.eyebrow}</p>
          <h1 className="display">{service.title}</h1>
          <p className="lede">{service.lede}</p>
          <div className="brass-line" style={{ marginBottom: 'var(--space-6)' }} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          {service.steps.map((step, i) => (
            <article key={i} className="spread reveal">
              <div className="spread-image" style={{ minHeight: '260px', border: 'none', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 4rem)', color: 'rgba(194,160,99,0.22)' }}>{step.index}</span>
              </div>
              <div className="spread-caption">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container gallery-grid">
          <div style={{ gridColumn: 'span 6' }}>
            <p className="eyebrow">{service.closingEyebrow}</p>
            <h2 style={{ marginBottom: 'var(--space-4)' }}>{service.closingTitle}</h2>
            <p className="muted">{service.closingText}</p>
          </div>
          <div style={{ gridColumn: 'span 6' }}>
            <p className="eyebrow">What it covers</p>
            <h2 style={{ marginBottom: 'var(--space-4)' }}>Deliverables</h2>
            <ul className="check-list">
              {service.closingBullets.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section room-ivory" style={{ borderBlock: 'var(--rule)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="eyebrow">Next step</p>
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>Have a clear goal? Let’s give it a stronger form.</h2>
          <p className="lede" style={{ marginInline: 'auto' }}>Tell us what you need and we’ll reply with scope, fit and timing within one working day.</p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <BUTTON variant="primary" asAnchor href={`/contact?service=${service.contactService}`}>{service.ctaLabel}</BUTTON>
            <BUTTON variant="ghost" asAnchor href="/pricing">See package prices</BUTTON>
            <BUTTON variant="ghost" asAnchor href="/estimate">Get an estimate</BUTTON>
          </div>
        </div>
      </section>
    </>
  );
}
