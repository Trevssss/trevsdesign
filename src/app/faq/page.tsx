import { PageHead } from '@/components/PageHead';
import { FAQ_ITEMS } from '@/content/faq';
import { BUTTON } from '@/components/ui';

export default function FAQPage() {
  return (
    <>
      <PageHead title="Straight answers before the first invoice" lede="If your question is not here, send it to us. We will answer in plain words." />

      <section className="section">
        <div className="container container--narrow">
          {FAQ_ITEMS.map((item, i) => (
            <details key={i} className="faq-row">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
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
