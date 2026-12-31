'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE, whatsappLink } from '@/content/site';

const TOP = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Prices' },
  { href: '/about', label: 'About' },
];

const MENU = [
  { href: '/work', label: 'Work', art: 0 },
  { href: '/services', label: 'Services', art: 1 },
  { href: '/pricing', label: 'Prices', art: 2 },
  { href: '/estimate', label: 'Estimate', art: 3 },
  { href: '/process', label: 'Process', art: 0 },
  { href: '/about', label: 'About', art: 2 },
  { href: '/notes', label: 'Notes', art: 1 },
  { href: '/contact', label: 'Contact', art: 3 },
];

const ART = [
  { src: '/wall/misunderstood-editorial.webp', w: 760, h: 1075 },
  { src: '/wall/born-to-stand-out.webp', w: 1400, h: 1980 },
  { src: '/wall/why-nigeria.webp', w: 760, h: 1075 },
  { src: '/wall/shindys-skincare.webp', w: 760, h: 428 },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [art, setArt] = useState(0);
  const [away, setAway] = useState(false);
  const pathname = usePathname();
  const opener = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); setAway(false); }, [pathname]);

  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);

  // Step out of the way while reading down, come back on the first scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 12) return;
      setAway(y > last && y > 240);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const button = opener.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key !== 'Tab') return;
      const items = dialog.current?.querySelectorAll<HTMLElement>('a, button');
      if (!items?.length) return;
      const first = items[0];
      const final = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); final.focus(); }
      else if (!e.shiftKey && document.activeElement === final) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; button?.focus(); };
  }, [open]);

  // Inner pages: sections marked .reveal arrive as they enter the screen.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    }), { threshold: 0.05, rootMargin: '0px 0px -6% 0px' });
    document.documentElement.classList.add('has-reveal');
    const watch = () => document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
    watch();
    // filters and lazy views add new items after the first pass
    const mo = new MutationObserver(watch);
    const main = document.getElementById('main');
    if (main) mo.observe(main, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);

  return (
    <>
      <header className={`site-header${away && !open ? ' is-away' : ''}`}>
        <Link href="/" className="wordmark" aria-label="Trevs Design, home">Trevs Design</Link>
        <nav className="header-nav" aria-label="Main">
          {TOP.map((l) => (
            <Link key={l.href} href={l.href} className="nav-wide" aria-current={pathname.startsWith(l.href) ? 'page' : undefined}>{l.label}</Link>
          ))}
          <button type="button" ref={opener} className="menu-btn" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(true)}>Menu</button>
          <Link href="/contact" className="quote-btn">Get a quote</Link>
        </nav>
      </header>

      {open && (
        <div className="full-menu" ref={dialog} role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="full-menu-top">
            <Link href="/" className="wordmark" onClick={() => setOpen(false)}>Trevs Design</Link>
            <button type="button" className="menu-btn" onClick={() => setOpen(false)} autoFocus>Close</button>
          </div>
          <div className="full-menu-body">
            <ul className="full-menu-list">
              {MENU.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} className="full-menu-link" onClick={() => setOpen(false)} onMouseEnter={() => setArt(m.art)} onFocus={() => setArt(m.art)}>{m.label}</Link>
                </li>
              ))}
            </ul>
            <div className="full-menu-art" aria-hidden="true">
              {ART.map((a, i) => <Image key={a.src} src={a.src} alt="" width={a.w} height={a.h} sizes="40vw" className={i === art ? 'on' : ''} />)}
            </div>
          </div>
          <div className="full-menu-contact">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {SITE.phoneDisplay}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <Link href="/faq" onClick={() => setOpen(false)}>Questions</Link>
          </div>
        </div>
      )}
    </>
  );
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === 'dark'); }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try { localStorage.setItem('trevs-theme', next ? 'dark' : 'light'); } catch { /* storage can be blocked */ }
  };
  return <button type="button" onClick={toggle}>{dark ? 'Switch to light pages' : 'Switch to dark pages'}</button>;
}
