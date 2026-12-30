import Link from 'next/link';
import { SERVICE_DETAILS, SERVICES_INDEX, BUNDLES } from '@/content/services';
import { BUTTON } from '@/components/ui';
import { CropMarks } from '@/components/shell/ShellEnhancements';

export default function ServicesPage() {
  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">{SERVICES_INDEX.eyebrow}</p>
          <h1 className="display">{SERVICES_INDEX.title}</h1>
          <p className="lede">{SERVICES_INDEX.lede}</p>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {SERVICE_DETAILS.map((service, i) => (
            <article key={service.slug} className="service-object reveal">
              <div className="service-visual" aria-hidden="true">
                <span className="price" style={{ fontSize: 'var(--type-display)' }}>0{i + 1}</span>
                <CropMarks />
              </div>
              <div>
                <p className="eyebrow">{service.indexDescription}</p>
                <h2 style={{ fontSize: 'var(--type-xl)' }}>{service.navLabel}</h2>
                <p className="muted">{service.method}. {service.lede}</p>
                <ul className="check-list" style={{ marginBottom: 'var(--space-4)' }}>
                  {service.indexList.map((item, j) => <li key={j}>{item}</li>)}
                </ul>
                <div className="cta-row">
                  <Link href={service.href} className="button button--primary">{service.indexCta}</Link>
                  <Link href="/pricing" className="text-link">See package prices</Link>
                </div>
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
