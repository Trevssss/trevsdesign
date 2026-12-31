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
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ol className="step-list">
            {service.steps.map((step) => (
              <li key={step.index}>
                <h2>{step.title}</h2>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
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
            <h2 style={{ marginBottom: 'var(--space-4)' }}>Deliverables</h2>
            <ul className="check-list">
              {service.closingBullets.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section room-ivory" style={{ borderBlock: 'var(--rule)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>Tell us the job. We will tell you the price.</h2>
          <p className="lede" style={{ marginInline: 'auto' }}>We reply with scope, fit and timing within one working day.</p>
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
