import { PageHead } from '@/components/PageHead';
import Link from 'next/link';
import { SERVICE_DETAILS, BUNDLES } from '@/content/services';
import { BUTTON } from '@/components/ui';

const VERBS = { campaign: 'Stop', brand: 'Remember', web: 'Act', care: 'Stay' } as const;
const ORDERED = (Object.keys(VERBS) as (keyof typeof VERBS)[]).map((slug) => SERVICE_DETAILS.find((s) => s.slug === slug)!);

export default function ServicesPage() {
  return (
    <>
      <PageHead title="Pick the job" lede="Stop people, stay in their memory, get them to act, keep the site running. Take one job, or put brand and web together for a launch that matches." art={['born-to-stand-out', 'shindys-skincare']} />

      <section className="section">
        <div className="container">
          {ORDERED.map((service) => (
            <article key={service.slug} className="service-row reveal">
              <div>
                <p className="service-verb" aria-hidden="true">{VERBS[service.slug]}</p>
                <Link href={service.href} className="button button--primary">{service.indexCta}</Link>
              </div>
              <div>
                <h2>{service.navLabel}</h2>
                <p>{service.indexDescription}</p>
                <ul className="check-list">
                  {service.indexList.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface-raised)', borderBlock: '1px solid var(--color-border)' }}>
        <div className="container">
          <p className="eyebrow">{BUNDLES.eyebrow}</p>
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>{BUNDLES.title}</h2>
          <p className="lede">{BUNDLES.lede}</p>
          <p className="small muted">{BUNDLES.note}</p>
          <ul className="check-list" style={{ marginTop: 'var(--space-3)' }}>
            {BUNDLES.items.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
          <div className="cta-row">
            <BUTTON variant="primary" asAnchor href="/contact">{BUNDLES.cta}</BUTTON>
            <BUTTON variant="ghost" asAnchor href="/estimate">Get an estimate</BUTTON>
          </div>
        </div>
      </section>
    </>
  );
}
