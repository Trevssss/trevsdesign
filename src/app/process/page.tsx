import { PROCESS_INTRO, PROCESS_STEPS, FEEDBACK_RULES } from '@/content/process';
import { BUTTON } from '@/components/ui';
import { CropMarks } from '@/components/shell/ShellEnhancements';

export default function ProcessPage() {
  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">{PROCESS_INTRO.eyebrow}</p>
          <h1 className="display">You always know what happens next.</h1>
          <p className="lede">{PROCESS_INTRO.lede}</p>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="process-ruler">
            {PROCESS_STEPS.map((step) => (
              <div key={step.index} className="process-stamp" data-stamp={`${step.index} · ${step.marker}`}>
                <h2 style={{ fontSize: 'var(--type-xl)', marginTop: 'var(--space-3)' }}>{step.name}</h2>
                <p className="small muted">{step.full}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface-raised)', borderBlock: '1px solid var(--color-border)' }}>
        <div className="container">
          <p className="eyebrow">{FEEDBACK_RULES.eyebrow}</p>
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>{FEEDBACK_RULES.title}</h2>
          <p className="lede">{FEEDBACK_RULES.text}</p>
          <ul className="check-list" style={{ marginBottom: 'var(--space-4)' }}>
            {FEEDBACK_RULES.items.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
          <BUTTON variant="primary" asAnchor href="/contact">Start a conversation</BUTTON>
        </div>
      </section>
    </>
  );
}
