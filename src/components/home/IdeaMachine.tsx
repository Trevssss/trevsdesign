'use client';

import { useEffect, useRef, useState } from 'react';

const STEPS = [
  '1. Your rough idea',
  '2. We give it shape',
  '3. We give it colour',
  '4. We give it a voice',
  '5. We put it to work',
];

const WA_BASE = 'https://wa.me/2348144438584';

function slugifyName(v: string) {
  return v.toLowerCase().replace(/[^a-z0-9]/g, '') || 'yourbusiness';
}

export function IdeaMachine() {
  const [name, setName] = useState('');
  const [step, setStep] = useState(0);
  const runRef = useRef<HTMLDivElement>(null);
  const g1Ref = useRef<HTMLDivElement>(null);
  const g2Ref = useRef<HTMLDivElement>(null);
  const lastRef = useRef(-1);

  const displayName = name.trim() || 'Your Business';
  const domain = slugifyName(name.trim()) + '.com';
  const waHref = name.trim()
    ? `${WA_BASE}?text=${encodeURIComponent('Hello Trevs Design, I want to talk about ' + name.trim())}`
    : WA_BASE;

  useEffect(() => {
    const run = runRef.current;
    const g1 = g1Ref.current;
    const g2 = g2Ref.current;
    if (!run) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const r = run.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      if (g1) g1.style.transform = `rotate(${p * 360}deg)`;
      if (g2) g2.style.transform = `rotate(${-p * 360}deg)`;
      const s = Math.min(4, Math.floor(p * 5));
      if (s === lastRef.current) return;
      lastRef.current = s;
      setStep(s);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const cardClass = ['im-card', step >= 1 ? 's1' : '', step >= 2 ? 's2' : '', step >= 3 ? 's3' : '', step >= 4 ? 's4' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <section className="idea-machine" aria-label="The Idea Machine">
      <div className="im-hero container">
        <p className="eyebrow">Trevs Design / The Idea Machine</p>
        <h1 className="im-title">
          Feed us an idea.
          <br />
          <em>Get a brand<br />that moves.</em>
        </h1>
        <label htmlFor="im-name" className="im-label">Type your business name, then scroll</label>
        <input
          id="im-name"
          className="im-input"
          maxLength={24}
          placeholder="Your business name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="organization"
        />
        <div className="cta-row" style={{ marginTop: '8px' }}>
          <a className="button button--primary" href="/contact">Get a free quote</a>
          <a className="button button--ghost" href="/work">See the work</a>
        </div>
      </div>

      <div id="im-run" className="im-run" ref={runRef}>
        <div className="im-pin">
          <div className="im-gear im-gear-1" ref={g1Ref} aria-hidden="true" />
          <div className="im-gear im-gear-2" ref={g2Ref} aria-hidden="true" />
          <h2 className="im-step" aria-live="polite">{STEPS[step]}</h2>

          <div className={cardClass} aria-label="Brand preview card">
            <div className="im-sun" aria-hidden="true" />
            <div className="im-block" aria-hidden="true" />
            <div className="im-name">{displayName}</div>
            <div className="im-bar">{domain}</div>
            <div className="im-buy">Order now</div>
          </div>

          <div className="im-dots" aria-label={`Step ${step + 1} of 5`}>
            {STEPS.map((_, i) => (
              <i key={i} className={i <= step ? 'on' : ''} />
            ))}
          </div>
          <p className="im-scroll-hint">Scroll to run the machine</p>
        </div>
      </div>

      <div className="container im-services">
        <div className="proof-strip" style={{ marginBottom: 'var(--space-5)' }}>
          <p>We start with the decision.</p>
          <p>Clear timelines, milestones you can track.</p>
          <p>Local insight, global delivery standards.</p>
          <p>Bespoke by design.</p>
        </div>
        <p className="eyebrow">What we make</p>
        <h2 className="display" style={{ fontSize: 'var(--type-2xl)', maxWidth: '16ch' }}>Pick one job, or build the whole thing.</h2>
        <ul className="im-service-list">
          <li>
            <span className="im-service-name">Graphic design</span>
            <small>Posters, fliers and campaigns that stop people.</small>
          </li>
          <li>
            <span className="im-service-name">Brand identity</span>
            <small>A look people recognise the second time.</small>
          </li>
          <li>
            <span className="im-service-name">Websites</span>
            <small>Built to get visitors to act. From ₦85,000.</small>
          </li>
        </ul>
        <div className="im-end">
          <p className="eyebrow">Next in the machine</p>
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>Your idea is next in the machine.</h2>
          <p className="lede">Tell us what needs to change.</p>
          <div className="cta-row">
            <a className="button button--primary" id="im-wa" target="_blank" rel="noopener noreferrer" href={waHref}>Chat on WhatsApp</a>
            <a className="button button--ghost" href="/contact">Get a free quote</a>
          </div>
        </div>
      </div>
    </section>
  );
}
