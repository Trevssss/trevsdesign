import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PRIVACY_POLICY, TERMS_OF_SERVICE, LEGAL_LAST_UPDATED } from '@/content/legal';
import { BUTTON } from '@/components/ui';

type LegalPageProps = { params: Promise<{ kind: string }> };

export function generateStaticParams() {
  return [{ kind: 'privacy' }, { kind: 'terms' }];
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { kind } = await params;
  if (kind === 'privacy') return { title: 'Privacy policy', description: 'How Trevs Design handles enquiry and project information.' };
  if (kind === 'terms') return { title: 'Service terms', description: 'Terms for working with Trevs Design.' };
  return {};
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { kind } = await params;
  if (kind !== 'privacy' && kind !== 'terms') notFound();
  const doc = kind === 'privacy' ? PRIVACY_POLICY : TERMS_OF_SERVICE;

  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">Legal / {kind === 'privacy' ? 'Privacy' : 'Terms'}</p>
          <h1 className="display">{doc.title}</h1>
          <p><strong>Last updated:</strong> {LEGAL_LAST_UPDATED}</p>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          {doc.sections.map((section, i) => (
            <section key={i} className="legal-section">
              <h2>{section.heading}</h2>
              <p className="muted">{section.body}</p>
            </section>
          ))}
          <p className="small muted" style={{ marginTop: 'var(--space-5)', fontStyle: 'italic' }}>
            This document is flagged in /admin until a Nigerian lawyer has reviewed it.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="brass-line" />
          <div className="cta-row">
            <BUTTON variant="primary" asAnchor href="/">Return to home</BUTTON>
            <Link href="/contact" className="text-link">Get a quote →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
