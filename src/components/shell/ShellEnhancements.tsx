'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { WHATSAPP_MESSAGE } from '@/content/site';

export function CropMarks() {
  return (
    <>
      <span className="crop-corner crop-corner--tl" aria-hidden="true" />
      <span className="crop-corner crop-corner--tr" aria-hidden="true" />
      <span className="crop-corner crop-corner--bl" aria-hidden="true" />
      <span className="crop-corner crop-corner--br" aria-hidden="true" />
    </>
  );
}

export function RegistrationTarget({ size = 44 }: { size?: number }) {
  return (
    <svg className="registration-target" width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true" style={{ width: size, height: size }}>
      <circle cx="22" cy="22" r="11" stroke="currentColor" strokeWidth="1" />
      <circle cx="22" cy="22" r="4" stroke="var(--press-red)" strokeWidth="1" />
      <path d="M22 0V44M0 22H44" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

const NAV = [
  { href: '/work', label: 'Work', poster: '/portfolio-assets/misunderstood-editorial.webp' },
  { href: '/services', label: 'Services', poster: '/portfolio-assets/born-to-stand-out.webp' },
  { href: '/pricing', label: 'Price', poster: '/portfolio-assets/quant-interface.webp' },
  { href: '/estimate', label: 'Estimate', poster: '/portfolio-assets/why-nigeria.webp' },
  { href: '/process', label: 'Process', poster: '/portfolio-assets/shindys-skincare.webp' },
  { href: '/about', label: 'About', poster: '/portfolio-assets/misunderstood-editorial.webp' },
  { href: '/notes', label: 'Notes', poster: '/portfolio-assets/born-to-stand-out.webp' },
  { href: '/contact', label: 'Contact', poster: '/portfolio-assets/why-nigeria.webp' },
];

export function ShellEnhancements() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal, .image-reveal'));
    if (reduced) {
      items.forEach((el) => el.classList.add('is-visible'));
      document.documentElement.classList.remove('has-reveal');
      return;
    }
    document.documentElement.classList.add('has-reveal');
    const show = (el: Element) => el.classList.add('is-visible');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) show(el);
      else io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try { localStorage.setItem('trevs-theme', next ? 'dark' : 'light'); } catch { /* ignore */ }
  };

  return (
    <>
      <button type="button" className="theme-toggle" onClick={toggleTheme} aria-pressed={dark} aria-label={dark ? 'Light table' : 'Dark table'}>
        {dark ? 'Light' : 'Dark'}
      </button>
      {!open && (
        <button
          type="button"
          className="menu-btn"
          aria-label="Open menu"
          aria-expanded={false}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
        >
          Menu
        </button>
      )}

      {open && (
        <div className="full-menu" id="site-menu" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="full-menu-top">
            <span className="wordmark"><span className="td-mark">TD</span>TREVS DESIGN</span>
            <button type="button" className="menu-btn" onClick={() => setOpen(false)} aria-label="Close menu" autoFocus>Close</button>
          </div>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
          <ul className="full-menu-list">
            {NAV.map((item) => (
              <li key={item.href} className="full-menu-item">
                <Link href={item.href} className="full-menu-poster" aria-hidden="true" tabIndex={-1}>
                  <Image src={item.poster} alt="" width={120} height={160} />
                </Link>
                <Link href={item.href} className="full-menu-link" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="full-menu-contact">
            <a href="mailto:orjiuchechitrevor@gmail.com">orjiuchechitrevor@gmail.com</a>
            <a href={`https://wa.me/2348144438584?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`} target="_blank" rel="noopener">WhatsApp 0814 443 8584</a>
          </div>
        </div>
      )}

      <div className="mobile-bar" aria-label="Quick actions">
        <a className="mobile-bar-btn" href={`https://wa.me/2348144438584?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`} target="_blank" rel="noopener">WhatsApp</a>
        <Link className="mobile-bar-btn mobile-bar-btn--primary" href="/contact">Get a quote</Link>
      </div>
    </>
  );
}
