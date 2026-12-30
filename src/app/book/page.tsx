import { PAID_CALL, BANK, SITE } from '@/content/site';
import { BUTTON } from '@/components/ui';

export default async function BookPage({ searchParams }: { searchParams: Promise<{ sent?: string }> }) {
  const { sent } = await searchParams;

  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">Booking / Paid creative call</p>
          <h1 className="display">Pay first. Then choose a time that works.</h1>
          <p className="lede">{PAID_CALL.summary}</p>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

      <section className="section">
        <div className="container gallery-grid">
          <div style={{ gridColumn: 'span 7' }}>
            <div className="panel">
              <span className="badge">₦15,000 / 30 minutes</span>
              <h2 style={{ marginTop: 'var(--space-4)' }}>What we will cover</h2>
              <ul className="check-list" style={{ marginBottom: 'var(--space-4)' }}>{PAID_CALL.covers.map((c, i) => <li key={i}>{c}</li>)}</ul>
              <p className="small muted">{PAID_CALL.adviceNote}</p>
              <div className="brass-line" />
              <p>Transfer to <strong>{BANK.accountNumber}</strong>, {BANK.bankNameFull}, <strong>{BANK.accountName}</strong>.</p>
              <p className="small muted">{BANK.officialLine}</p>
            </div>
          </div>
          <div style={{ gridColumn: 'span 5' }}>
            <div className="panel">
              <p className="eyebrow">How booking works</p>
              {PAID_CALL.flow.map((step, i) => (
                <div key={i} style={{ marginBottom: 'var(--space-4)' }}>
                  <strong>{step.title}</strong>
                  <p className="small muted" style={{ margin: 0 }}>{step.text}</p>
                </div>
              ))}
              <p className="small muted">Status stays “awaiting confirmation” until Trevor checks the bank. We never mark paid from a visitor's claim.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface-raised)', borderBlock: '1px solid var(--color-border)' }}>
        <div className="container container--narrow">
          <p className="eyebrow">Send confirmation</p>
          <h2 style={{ fontSize: 'var(--type-2xl)' }}>Request your call time</h2>
          {sent === '1' && (
            <div className="panel" style={{ borderColor: 'var(--press-red)', marginBottom: 'var(--space-4)' }} role="status">
              <p className="eyebrow">Received</p>
              <p style={{ margin: 0 }}>Your confirmation was sent. Status stays “awaiting confirmation” until Trevor checks the bank, then we reply with available times.</p>
            </div>
          )}
          <form className="form-grid" action="https://splitforms.com/api/submit" method="post">
            <input type="hidden" name="access_key" value="e0411708a13f41918704dbf9a4bbf323" />
            <input type="hidden" name="subject" value="Paid creative call booking" />
            <input type="hidden" name="from_name" value="TREVS DESIGN Website" />
            <input type="hidden" name="_next" value="https://trevsdesign.vercel.app/book?sent=1" />
            <div className="field">
              <label className="field-label" htmlFor="booking-name">Your name</label>
              <input className="input" id="booking-name" name="name" autoComplete="name" required />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="booking-email">Email address</label>
              <input className="input" id="booking-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="booking-whatsapp">WhatsApp number</label>
              <input className="input" id="booking-whatsapp" name="whatsapp" type="tel" autoComplete="tel" required />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="booking-note">What should we focus on?</label>
              <textarea className="input" id="booking-note" name="message" required rows={4} />
            </div>
            <label className="small"><input type="checkbox" name="payment_confirmed" value="yes" required /> I have paid ₦15,000 and will send the bank confirmation if requested.</label>
            <BUTTON variant="primary" type="submit">Confirm payment and request a time</BUTTON>
          </form>
        </div>
      </section>
    </>
  );
}
