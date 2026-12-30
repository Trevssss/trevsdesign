import Link from 'next/link';
import { SITE, WHATSAPP_MESSAGE } from '@/content/site';

export default function OfflinePage() {
  return (
    <section className="section">
      <div className="container container--narrow">
        <p className="eyebrow">Offline / Proof sheet</p>
        <h1 className="display">You are offline.</h1>
        <p className="lede">The pages you already opened are still available. Reconnect to load the rest of the site.</p>
        <div className="cta-row">
          <Link href="/" className="button button--primary">Try home again</Link>
          <a className="button button--ghost" href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`} target="_blank" rel="noopener">WhatsApp {SITE.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
