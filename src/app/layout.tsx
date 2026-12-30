import type { Metadata } from 'next';
import Link from 'next/link';
import '@/app/styles.css';
import { SITE, WHATSAPP_MESSAGE } from '@/content/site';
import { ShellEnhancements } from '@/components/shell/ShellEnhancements';

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | Posters that stop people. Websites that get them to act.`,
    template: `%s | ${SITE.name}`,
  },
  description: `${SITE.name} designs brands, campaigns and websites for businesses in Nigeria and abroad. Trevor Orji leads every project.`,
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: `${SITE.name} | Posters that stop people. Websites that get them to act.`,
    description: 'We design brands, campaigns and websites for businesses in Nigeria and abroad. Trevor leads every project.',
    url: SITE.url,
    siteName: SITE.name,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Trevs Design — Posters that stop people. Websites that get them to act.' }],
    locale: 'en_NG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | Posters that stop people. Websites that get them to act.`,
    description: 'We design brands, campaigns and websites for businesses in Nigeria and abroad. Trevor leads every project.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  manifest: '/manifest.json',
  icons: { icon: '/og-image.svg', apple: '/og-image.svg' },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE.name,
  url: SITE.url,
  founder: { '@type': 'Person', name: SITE.founder },
  email: SITE.email,
  telephone: SITE.phoneIntl,
  description: 'Independent graphic design and web development studio led by Trevor Orji, serving Nigerian and international businesses.',
  areaServed: ['Nigeria', 'Worldwide'],
  address: { '@type': 'PostalAddress', addressCountry: 'NG' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#F5F1E8" />
        <link rel="preload" href="/fonts/big-shoulders-display-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/source-sans-3-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){try{var t=localStorage.getItem('trevs-theme');var m=window.matchMedia('(prefers-color-scheme: dark)');if(t==='dark'||(!t&&m.matches)){document.documentElement.dataset.theme='dark';}}catch(e){}})();
            `,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <header className="site-header">
          <Link href="/" className="wordmark" aria-label={`${SITE.name} home`}>
            <span className="td-mark" aria-hidden="true">TD</span>
            <span>TREVS DESIGN<small>{SITE.tagline}</small></span>
          </Link>
          <div className="header-actions">
            <ShellEnhancements />
            <Link href="/contact" className="quote-btn">Get a quote</Link>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
            <p className="footer-statement" style={{ marginTop: 'var(--space-4)' }}>Posters that stop people. Websites that get them to act.</p>
            <div className="footer-grid">
              <div>
                <h3>Studio</h3>
                <ul>
                  <li><Link href="/about">About</Link></li>
                  <li><Link href="/process">Process</Link></li>
                  <li><Link href="/notes">Notes</Link></li>
                  <li><Link href="/faq">FAQ</Link></li>
                </ul>
              </div>
              <div>
                <h3>Services</h3>
                <ul>
                  <li><Link href="/services/web">Web design &amp; build</Link></li>
                  <li><Link href="/services/brand">Logo &amp; brand identity</Link></li>
                  <li><Link href="/services/campaign">Flier, poster &amp; social</Link></li>
                  <li><Link href="/services/care">Website care</Link></li>
                  <li><Link href="/pricing">Pricing</Link></li>
                  <li><Link href="/estimate">Estimate</Link></li>
                </ul>
              </div>
              <div>
                <h3>Work</h3>
                <ul>
                  <li><Link href="/work">View all work</Link></li>
                  <li><Link href="/book">Book a call</Link></li>
                  <li><Link href="/pay">Pay</Link></li>
                </ul>
              </div>
              <div>
                <h3>Contact</h3>
                <ul>
                  <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                  <li><a href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`} target="_blank" rel="noopener">{SITE.phoneDisplay}</a></li>
                  <li><span className="muted">{SITE.locationNote}</span></li>
                  <li><Link href="/contact">Get a free quote</Link></li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} {SITE.name}. {SITE.founder} leads every project.</span>
              <span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span>
            </div>
          </div>
        </footer>
        <a
          href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
          target="_blank"
          rel="noopener"
          className="whatsapp-float"
          aria-label={`Chat with ${SITE.name} on WhatsApp`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-4.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </a>
      </body>
    </html>
  );
}
