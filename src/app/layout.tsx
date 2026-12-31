import type { Metadata } from 'next';
import Link from 'next/link';
import '@/app/styles.css';
import { SITE, whatsappLink } from '@/content/site';
import { SiteHeader, ThemeToggle } from '@/components/shell/SiteHeader';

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
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Trevs Design: Posters that stop people. Websites that get them to act.' }],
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
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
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
        <meta name="theme-color" content="#FFC21A" />
        <link rel="preload" href="/fonts/big-shoulders-display-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.documentElement.classList.add('js');(function(){try{var t=localStorage.getItem('trevs-theme');var m=window.matchMedia('(prefers-color-scheme: dark)');if(t==='dark'||(!t&&m.matches)){document.documentElement.dataset.theme='dark';}}catch(e){}})();
            `,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <div className="footer-grid">
              <div>
                <h2>Services</h2>
                <ul>
                  <li><Link href="/services/campaign">Fliers, posters and social</Link></li>
                  <li><Link href="/services/brand">Logo and brand identity</Link></li>
                  <li><Link href="/services/web">Website design and build</Link></li>
                  <li><Link href="/services/care">Website care</Link></li>
                </ul>
              </div>
              <div>
                <h2>Prices</h2>
                <ul>
                  <li><Link href="/pricing">Price list</Link></li>
                  <li><Link href="/estimate">Estimate a project</Link></li>
                  <li><Link href="/book">Book a paid call</Link></li>
                  <li><Link href="/pay">Pay an invoice</Link></li>
                </ul>
              </div>
              <div>
                <h2>Studio</h2>
                <ul>
                  <li><Link href="/work">Work</Link></li>
                  <li><Link href="/about">About</Link></li>
                  <li><Link href="/process">Process</Link></li>
                  <li><Link href="/notes">Notes</Link></li>
                  <li><Link href="/faq">Questions</Link></li>
                </ul>
              </div>
              <div>
                <h2>Talk to Trevor</h2>
                <ul>
                  <li><Link href="/contact">Get a free quote</Link></li>
                  <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {SITE.phoneDisplay}</a></li>
                  <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} {SITE.name}, {SITE.locationNote}</span>
              <span><Link href="/privacy">Privacy</Link> &nbsp; <Link href="/terms">Terms</Link> &nbsp; <ThemeToggle /></span>
            </div>
          </div>
          <p className="footer-name" aria-hidden="true">Trevs Design</p>
        </footer>
        <nav className="mobile-bar" aria-label="Quick contact">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <Link href="/contact">Get a quote</Link>
        </nav>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label={`Chat with ${SITE.name} on WhatsApp`}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-4.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>
        </a>
      </body>
    </html>
  );
}
