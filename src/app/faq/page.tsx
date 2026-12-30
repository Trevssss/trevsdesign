import { FAQ_ITEMS } from '@/content/faq';
import { BUTTON } from '@/components/ui';

export default function FAQPage() {
  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">FAQ / Before we begin</p>
          <h1 className="display">Straight answers, before the first invoice.</h1>
          <p className="lede">If your question is not here, send it directly. We will answer without using jargon.</p>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          {FAQ_ITEMS.map((item, i) => (
            <details key={i} className="faq-row" style={{ borderBottom: '1px solid var(--soft-rule)' }}>
              <summary style={{ cursor: 'pointer', paddingBlock: 'var(--space-4)', fontWeight: 700, fontSize: 'var(--type-lg)', listStyle: 'none' }}>
                <span style={{ color: 'var(--press-red)', marginRight: '12px' }}>+</span>{item.question}
              </summary>
              <p className="muted" style={{ marginBottom: 'var(--space-4)' }}>{item.answer}</p>
            </details>
          ))}
          <div className="cta-row" style={{ marginTop: 'var(--space-5)' }}>
            <BUTTON variant="primary" asAnchor href="/contact">Ask a question</BUTTON>
          </div>
        </div>
      </section>
    </>
  );
}
