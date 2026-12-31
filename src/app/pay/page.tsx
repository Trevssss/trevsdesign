import { PageHead } from '@/components/PageHead';
import Link from 'next/link';
import { BANK, SITE, WHATSAPP_PAYMENT_MESSAGE } from '@/content/site';
import { BUTTON } from '@/components/ui';

export default function PayPage() {
  return (
    <>
      <PageHead title="Pay by bank transfer" lede="Use these details once we have agreed the scope and you have a proposal." />

      <section className="section">
        <div className="container gallery-grid">
          <div style={{ gridColumn: 'span 7' }}>
            <div className="ticket">
              <p className="eyebrow" style={{ marginTop: 0 }}>Official receiving account</p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--type-2xl)', fontWeight: 900, letterSpacing: '0.04em', marginBottom: 'var(--space-2)' }}>{BANK.accountNumber}</p>
              <p style={{ fontWeight: 700, marginBottom: 'var(--space-1)' }}>{BANK.accountName}</p>
              <p className="muted" style={{ marginBottom: 'var(--space-3)' }}>{BANK.bankNameFull}</p>
              <p className="small muted">{BANK.officialLine}</p>
              <div className="brass-line" />
              <div className="cta-row">
                <BUTTON variant="primary" asAnchor href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_PAYMENT_MESSAGE)}`} target="_blank" rel="noopener">I have sent the money</BUTTON>
              </div>
              <p className="small muted" style={{ marginTop: 'var(--space-3)' }}>After making your transfer, send your confirmation by WhatsApp or email. Status stays “awaiting confirmation” until Trevor checks the bank.</p>
            </div>
          </div>
          <div style={{ gridColumn: 'span 5' }}>
            <div className="panel">
              <p className="eyebrow">Payment terms</p>
              <ul className="check-list" style={{ marginBottom: 'var(--space-4)' }}>
                <li>50% to begin, 50% before final files or launch.</li>
                <li>Larger projects may use milestones.</li>
                <li>Work pauses if an invoice is overdue.</li>
              </ul>
              <Link href="/contact" className="button button--ghost">Start a project</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
