"use client";

import { useEffect, useState } from 'react';

/**
 * Shell: desktop side rail + phone bottom dock.
 * Fixed chrome that stays out of the way of page content.
 */

export default function Shell({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="shell">
      {/* Desktop side rail */}
      <nav className="side-rail" aria-label="Main navigation">
        <div className="rail-inner">
          <a href="/" className="brand" aria-label="Trevs Design home">
            <span className="brand-mark">TD</span>
            <span className="brand-text">TREVS DESIGN</span>
            <span className="brand-sub">Nigerian + international design</span>
          </a>
          <ul className="rail-list">
            <li><a href="/work">Work</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/pricing">Price</a></li>
            <li><a href="/process">Process</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/notes">Notes</a></li>
            <li><a href="/faq">FAQ</a></li>
          </ul>
          <div className="rail-actions">
            <button type="button" className="button button--primary" onClick={() => window.location.href = '/contact'}>
              Get a free quote
            </button>
            <button type="button" className="button button--ghost theme-toggle" aria-label="Switch theme" aria-pressed="false">Theme</button>
          </div>
        </div>
      </nav>

      <main className="shell-main" id="main">
        {children}
      </main>

      {/* Phone bottom dock */}
      {mounted && (
        <nav className="bottom-dock" aria-label="Quick navigation">
          <a href="/work">Work</a>
          <a href="/services">Services</a>
          <a href="/pricing">Price</a>
          <a href="/contact" className="active">Quote</a>
        </nav>
      )}
    </div>
  );
}
