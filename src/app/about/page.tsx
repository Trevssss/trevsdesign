import { ABOUT } from '@/content/about';
import { BUTTON } from '@/components/ui';
import { RegistrationTarget } from '@/components/shell/ShellEnhancements';

export default function AboutPage() {
  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">{ABOUT.eyebrow}</p>
          <h1 className="display">You work with the person doing the work.</h1>
          <p className="lede">{ABOUT.lede}</p>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

      <section className="section">
        <div className="container gallery-grid">
          <div style={{ gridColumn: 'span 5' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <RegistrationTarget size={44} />
              <p className="eyebrow" style={{ marginBottom: 0 }}>{ABOUT.storyEyebrow}</p>
            </div>
            <h2 style={{ fontSize: 'var(--type-xl)', marginTop: 'var(--space-4)' }}>{ABOUT.storyTitle}</h2>
          </div>
          <div style={{ gridColumn: 'span 7' }}>
            {ABOUT.story.map((p, i) => <p key={i} style={{ marginBottom: 'var(--space-4)' }}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface-raised)', borderBlock: '1px solid var(--color-border)' }}>
        <div className="container">
          <p className="eyebrow">{ABOUT.valuesEyebrow}</p>
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>{ABOUT.valuesTitle}</h2>
          <div className="values-list">
            {ABOUT.values.map((v, i) => (
              <div key={i} className="value-row">
                <span className="value-name">{v.name}</span>
                <p className="value-body">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container gallery-grid">
          <div style={{ gridColumn: 'span 6' }}>
            <p className="eyebrow">{ABOUT.directEyebrow}</p>
            <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>{ABOUT.directTitle}</h2>
            <p className="lede">{ABOUT.directText}</p>
            <BUTTON variant="primary" asAnchor href="/contact">{ABOUT.expectCta}</BUTTON>
          </div>
          <div style={{ gridColumn: 'span 6' }}>
            <p className="eyebrow">{ABOUT.expectTitle}</p>
            <ul className="check-list">
              {ABOUT.expect.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
