import { PageHead } from '@/components/PageHead';
import { SITE, WHATSAPP_MESSAGE } from '@/content/site';
import { BriefBuilder } from '@/components/brief/BriefBuilder';

export default function ContactPage() {
  return (
    <>
      <PageHead title="Tell us what needs to change" lede="Four short steps. We reply with scope, fit and timing within one working day. If you leave halfway, your draft stays on this device." />

      <section className="section">
        <div className="container gallery-grid">
          <div style={{ gridColumn: 'span 7' }}>
            <BriefBuilder />
          </div>
          <div style={{ gridColumn: 'span 5' }}>
            <div className="panel" style={{ marginBottom: 'var(--space-4)' }}>
              <p className="eyebrow">Direct contact</p>
              <h2 style={{ marginBottom: 'var(--space-3)' }}>WhatsApp or email</h2>
              <p style={{ marginBottom: 'var(--space-2)' }}><a className="text-link" href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`} target="_blank" rel="noopener">{SITE.phoneDisplay}</a></p>
              <p style={{ marginBottom: 'var(--space-2)' }}><a className="text-link" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
              <p className="small muted" style={{ marginTop: 'var(--space-3)' }}>Reply within one working day.</p>
            </div>
            <div className="panel">
              <p className="eyebrow">What to include</p>
              <ul className="check-list">
                <li>What you need (website, brand, campaign, care, or bundle)</li>
                <li>Your audience and the outcome you want</li>
                <li>Any deadline or launch date</li>
                <li>A rough budget range</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
