'use client';

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PROJECTS } from '@/content/projects';
import { PROCESS_STEPS } from '@/content/process';
import { SITE, WHATSAPP_MESSAGE } from '@/content/site';
import dynamic from 'next/dynamic';
import { Gear } from '@/components/machine/Gear';

// The control panel is below the fold and interactive: load its code after first paint.
const SharedEstimator = dynamic(() => import('@/components/estimator/SharedEstimator').then((m) => m.SharedEstimator), {
  ssr: false,
  loading: () => (
    <p className="small muted">
      Waking the control panel. If it does not appear, <a className="text-link" href="/estimate">open the full estimator</a>.
    </p>
  ),
});

const WA_BASE = `https://wa.me/${SITE.whatsappNumber}`;

const STAGES = [
  {
    key: 'idea',
    label: 'Rough idea',
    title: 'A pencil sketch drops onto the belt.',
    copy: 'Scroll down to drive the belt and the gears forward. Scroll back and the machine runs in reverse.',
  },
  {
    key: 'shape',
    label: 'Shape',
    title: 'The press snaps the sketch into a grid.',
    copy: 'One clear structure. The idea starts to hold its shape.',
  },
  {
    key: 'colour',
    label: 'Colour',
    title: 'Ink rollers sweep across. You turn the dial.',
    copy: 'Three palettes, all built from charcoal, cream and press red. Pick the one that feels like the business.',
  },
  {
    key: 'voice',
    label: 'Voice',
    title: 'Type blocks fall into place and lock.',
    copy: 'Your business name lands last, set in Bricolage Grotesque.',
  },
  {
    key: 'launch',
    label: 'Launch',
    title: 'The poster unfolds into a website.',
    copy: 'First a phone screen, then a full page with a button that works.',
  },
];

const PALETTES = [
  { key: 'cream', label: 'Cream on charcoal' },
  { key: 'red', label: 'Press red on cream' },
  { key: 'charcoal', label: 'Charcoal on cream' },
];

function slugifyName(v: string) {
  return v.toLowerCase().replace(/[^a-z0-9]/g, '') || 'yourbusiness';
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function MachineHome() {
  const [name, setName] = useState('');
  const [palette, setPalette] = useState(0);
  const [stage, setStage] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [panelReady, setPanelReady] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const runRef = useRef<HTMLDivElement>(null);
  const lastStage = useRef(-1);
  const trayRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ down: boolean; startX: number; startLeft: number }>({ down: false, startX: 0, startLeft: 0 });

  const displayName = name.trim() || 'Your Business';
  const domain = slugifyName(name.trim()) + '.com';
  const contactHref = name.trim() ? `/contact?name=${encodeURIComponent(name.trim())}` : '/contact';
  const waHref = name.trim()
    ? `${WA_BASE}?text=${encodeURIComponent('Hello Trevs Design, I want to talk about ' + name.trim())}`
    : `${WA_BASE}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  // Only load the interactive control panel when the visitor gets close to it.
  useEffect(() => {
    const el = panelRef.current;
    if (!el || panelReady) return;
    if (typeof IntersectionObserver === 'undefined') {
      setPanelReady(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPanelReady(true);
          io.disconnect();
        }
      },
      { rootMargin: '700px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [panelReady]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, []);

  useEffect(() => {
    const run = runRef.current;
    if (!run || reduced) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = run.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - window.innerHeight), 0, 1);
      run.style.setProperty('--p', p.toFixed(4));
      const s = Math.min(STAGES.length - 1, Math.floor(p * STAGES.length));
      if (s !== lastStage.current) {
        lastStage.current = s;
        setStage(s);
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
    // Wait until the machine is near the viewport before attaching scroll work,
    // so first paint and hydration stay cheap on phones.
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
    };
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            start();
            io?.disconnect();
            io = null;
          }
        },
        { rootMargin: '25% 0px' }
      );
      io.observe(run);
    } else {
      start();
    }
    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced]);

  const goToStage = useCallback(
    (i: number) => {
      const next = clamp(i, 0, STAGES.length - 1);
      setStage(next);
      const run = runRef.current;
      if (!run || reduced) return;
      const top = run.getBoundingClientRect().top + window.scrollY;
      const travel = run.offsetHeight - window.innerHeight;
      const y = top + travel * ((next + 0.5) / STAGES.length);
      window.scrollTo({ top: y, behavior: 'smooth' });
    },
    [reduced]
  );

  const onRunKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      goToStage(stage + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      goToStage(stage - 1);
    }
  };

  // Output tray: drag to scroll (mouse/pen/touch) + native scroll + keyboard.
  useEffect(() => {
    const el = trayRef.current;
    if (!el) return;
    const down = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      drag.current = { down: true, startX: e.clientX, startLeft: el.scrollLeft };
      el.setPointerCapture?.(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag.current.down) return;
      el.scrollLeft = drag.current.startLeft - (e.clientX - drag.current.startX);
    };
    const up = () => {
      drag.current.down = false;
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, []);

  const services = useMemo(
    () => [
      { name: 'Graphic design', note: 'Posters, fliers and campaigns that stop people.', href: '/services/campaign' },
      { name: 'Brand identity', note: 'A look people recognise the second time.', href: '/services/brand' },
      { name: 'Websites', note: 'Built to get visitors to act. From ₦85,000.', href: '/services/web' },
      { name: 'Website care', note: 'Updates, backups and monitoring after launch. From ₦25,000/month.', href: '/services/care' },
    ],
    []
  );

  return (
    <div className="machine-home">
      {/* 1. Load the machine */}
      <section className="m-hero container" aria-label="The Idea Machine">
        <p className="eyebrow">
          <Gear size={18} teeth={10} strokeWidth={1.6} spokes={false} /> Trevs Design / The Idea Machine
        </p>
        <h1 className="m-title">
          Feed us an idea.
          <br />
          Get a brand that <em>moves.</em>
        </h1>
        <p className="m-sub">
          We design brands, campaigns and websites for businesses in Nigeria and abroad. Trevor leads every project.
        </p>
        <div className="m-field">
          <label htmlFor="m-name">Type your business name. It rides through the machine.</label>
          <div className="m-input-row">
            <input
              id="m-name"
              className="m-input"
              maxLength={24}
              placeholder="Your business name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="organization"
            />
            <a className="button button--primary" href="#story">
              Run the machine
            </a>
          </div>
          <p className="m-hint">Scroll, tap the step buttons, or use the arrow keys. Sound stays off.</p>
        </div>
        <div className="cta-row">
          <Link className="button button--primary" href={contactHref}>
            Get a free quote
          </Link>
          <Link className="button button--ghost" href="/work">
            See the work
          </Link>
        </div>

        {/* Live poster proof: the business name types straight onto the first print. */}
        <div className="m-hero-preview" aria-hidden="true">
          <div className="m-poster-back" />
          <div className="m-poster">
            <div className="m-poster-top">
              <span>Idea Machine / 01</span>
              <span>Trevs Design</span>
            </div>
            <div className="m-poster-mid">
              <span>{displayName}</span>
              <br />
              <em>starts here.</em>
            </div>
            <div className="m-poster-foot">
              <span>{domain}</span>
              <span className="m-poster-cta">Order now</span>
            </div>
          </div>
          <div className="m-poster-gear m-poster-gear-a">
            <Gear size={150} teeth={14} strokeWidth={1} />
          </div>
          <div className="m-poster-gear m-poster-gear-b">
            <Gear size={96} teeth={10} strokeWidth={1} />
          </div>
        </div>
      </section>

      {/* 2-6. The machine: rough idea, shape, colour, voice, launch */}
      <section
        className="m-run"
        id="story"
        ref={runRef}
        aria-label="The machine: from rough idea to launch"
        tabIndex={0}
        onKeyDown={onRunKey}
        data-reduced={reduced ? 'true' : 'false'}
      >
        <div className="m-pin">
          <div className="m-floor" aria-hidden="true" />
          <div className="m-gear m-gear-a" aria-hidden="true">
            <Gear size={230} teeth={18} />
          </div>
          <div className="m-gear m-gear-b" aria-hidden="true">
            <Gear size={140} teeth={12} />
          </div>
          <div className="m-gear m-gear-c" aria-hidden="true">
            <Gear size={90} teeth={10} />
          </div>

          <div className="m-stage">
            <div className="m-stage-copy">
              <p className="eyebrow m-stage-eyebrow">
                Scene {stage + 2} of 10 / {STAGES[stage].label}
              </p>
              <h2 className="m-stage-title" aria-live="polite">
                {STAGES[stage].title}
              </h2>
              <p className="m-stage-copy-text">{STAGES[stage].copy}</p>

              {stage === 2 && (
                <div className="m-dial-wrap">
                  <button
                    type="button"
                    className="m-dial"
                    onClick={() => setPalette((p) => (p + 1) % PALETTES.length)}
                    aria-label={`Turn the colour dial. Current palette: ${PALETTES[palette].label}`}
                  >
                    <span className="m-dial-knob" aria-hidden="true" style={{ transform: `rotate(${palette * 120}deg)` }} />
                    <span className="m-dial-label">{PALETTES[palette].label}</span>
                  </button>
                  <div className="m-palette-dots" aria-hidden="true">
                    {PALETTES.map((p, i) => (
                      <i key={p.key} className={i === palette ? 'on' : ''} />
                    ))}
                  </div>
                </div>
              )}

              <div className="m-stepnav" role="group" aria-label="Machine steps">
                <button type="button" className="m-step-btn" onClick={() => goToStage(stage - 1)} disabled={stage === 0} aria-label="Previous step">
                  ←
                </button>
                <div className="m-dots">
                  {STAGES.map((s, i) => (
                    <button
                      key={s.key}
                      type="button"
                      className={`m-dot${i === stage ? ' on' : ''}`}
                      aria-label={`Step ${i + 1}: ${s.label}`}
                      aria-pressed={i === stage}
                      onClick={() => goToStage(i)}
                    />
                  ))}
                </div>
                <button type="button" className="m-step-btn" onClick={() => goToStage(stage + 1)} disabled={stage === STAGES.length - 1} aria-label="Next step">
                  →
                </button>
              </div>
            </div>

            <div className="m-object" data-stage={stage} data-palette={PALETTES[palette].key} aria-hidden="true">
              <div className="m-press">
                <div className="m-press-head" />
                <div className="m-press-rod" />
              </div>
              <div className="m-rollers">
                <span className="m-roller" />
                <span className="m-roller" />
              </div>
              <div className="m-sheet">
                <div className="m-grid" />
                <svg className="m-sketch" viewBox="0 0 200 120" fill="none">
                  <path d="M22 92c18-34 40-52 64-48 18 3 22 24 12 38-9 13-28 16-40 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  <path d="M96 50c14-10 30-10 44 0M104 64c10-6 22-6 32 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M148 36l14-14M154 44l16-6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                </svg>
                <div className="m-sheet-name">{displayName}</div>
                <div className="m-sheet-sub">{domain}</div>
                <div className="m-sheet-cta">Order now</div>
              </div>
              <div className="m-phone">
                <span className="m-phone-notch" />
                <span className="m-phone-screen">{displayName}</span>
              </div>
              <div className="m-belt">
                <span className="m-belt-track" />
                <span className="m-belt-roller" />
                <span className="m-belt-roller" />
                <span className="m-belt-roller" />
                <span className="m-belt-roller" />
              </div>
              <div className="m-type-blocks">
                <span className="m-block m-block-1" />
                <span className="m-block m-block-2" />
                <span className="m-block m-block-3" />
                <span className="m-block m-block-name">{displayName}</span>
              </div>
            </div>
          </div>

          <p className="m-run-hint" aria-hidden="true">
            {stage < STAGES.length - 1 ? 'Scroll to run the machine' : 'Scroll on for the output tray'}
          </p>
        </div>
      </section>

      {/* 7. Output tray */}
      <section className="m-section m-tray" id="work" aria-label="Output tray">
        <div className="container">
          <p className="eyebrow">Output tray / Five pieces</p>
          <h2 className="display">Each piece started with something people needed to notice.</h2>
          <p className="lede">Drag, flip and open the five real portfolio pieces. Concept work is labelled.</p>
        </div>
        <div className="m-tray-track" ref={trayRef} tabIndex={0} aria-label="Portfolio pieces, scroll horizontally">
          {PROJECTS.map((p) => {
            const isFlipped = !!flipped[p.slug];
            return (
              <article key={p.slug} className={`m-piece${isFlipped ? ' is-flipped' : ''}`}>
                <div className="m-piece-inner">
                  <div className="m-piece-face m-piece-front">
                    <div className="m-piece-image">
                      <Image src={p.image} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 899px) 78vw, 360px" />
                    </div>
                    <div className="m-piece-meta">
                      <span className="badge badge--outline">{p.concept ? 'Studio concept' : 'Graphic work'}</span>
                      <h3>{p.title}</h3>
                      <p className="small muted">{p.categoryLabel}</p>
                    </div>
                  </div>
                  <div className="m-piece-face m-piece-back">
                    <p className="eyebrow">The problem</p>
                    <p>{p.problem}</p>
                    <p className="eyebrow">The response</p>
                    <p>{p.response}</p>
                    <Link href={`/work/${p.slug}`} className="text-link">
                      Open case page →
                    </Link>
                  </div>
                </div>
                <div className="m-piece-actions">
                  <button
                    type="button"
                    className="button button--ghost m-piece-flip"
                    aria-pressed={isFlipped}
                    onClick={() => setFlipped((f) => ({ ...f, [p.slug]: !f[p.slug] }))}
                  >
                    {isFlipped ? 'Show piece' : 'Flip piece'}
                  </button>
                  <Link href={`/work/${p.slug}`} className="text-link">
                    Case page →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Services: pick one job or build together */}
      <section className="m-section container" id="services" aria-label="Services">
        <p className="eyebrow">What we make</p>
        <h2 className="display">Pick one job, or build the brand and website together.</h2>
        <ul className="m-service-list">
          {services.map((s, i) => (
            <li key={s.name}>
              <span className="m-service-index">0{i + 1}</span>
              <Link href={s.href} className="m-service-name">
                {s.name}
              </Link>
              <small>{s.note}</small>
            </li>
          ))}
        </ul>
        <p className="small muted">Web + brand bundles get a modest discount when scoped together.</p>
      </section>

      {/* 8. Control panel */}
      <section className="m-section m-panel" id="estimate" aria-label="Control panel">
        <div className="container">
          <p className="eyebrow">Control panel / Estimate</p>
          <h2 className="display">Price your project before we talk.</h2>
          <p className="lede">Flip the switches and pull the lever. The job ticket prints beside you and carries into your enquiry.</p>
          <div className="control-panel" ref={panelRef}>
            {panelReady ? (
              <Suspense fallback={<p className="small muted">Loading estimator.</p>}>
                <SharedEstimator />
              </Suspense>
            ) : (
              <p className="small muted">
                The control panel wakes as you reach it. You can also <a className="text-link" href="/estimate">open the full estimator</a>.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 9. Trevor, the operator */}
      <section className="m-section m-operator" id="trevor" aria-label="Trevor Orji, the operator">
        <div className="container">
          <p className="eyebrow">The operator / {SITE.founder}</p>
          <h2 className="display">You work with the person doing the work.</h2>
          <div className="m-operator-grid">
            <div className="m-operator-side">
              <Gear size={54} teeth={12} strokeWidth={1.3} />
              <p className="eyebrow">Graphic designer</p>
              <p>
                I make posters, campaign assets and identities around one clear message: editorial composition, print and
                social exports, on-brand campaign systems.
              </p>
            </div>
            <div className="m-operator-gear" aria-hidden="true">
              <Gear size={180} teeth={16} strokeWidth={1} />
            </div>
            <div className="m-operator-side m-operator-side--right">
              <Gear size={54} teeth={12} strokeWidth={1.3} />
              <p className="eyebrow">Web developer</p>
              <p>
                I build fast, responsive, accessible front ends with clear conversion paths; performance-conscious, SEO
                and conversion-ready.
              </p>
            </div>
          </div>
          <p className="lede m-operator-quote">&ldquo;I design the message and build the experience that carries it.&rdquo;</p>
          <Link href="/about" className="text-link">
            Read about the studio →
          </Link>
        </div>
      </section>

      {/* Process strip */}
      <section className="m-section container" aria-label="Process">
        <p className="eyebrow">Process / Discover to Deliver</p>
        <h2 className="display">You always know what happens next.</h2>
        <div className="m-process">
          {PROCESS_STEPS.map((step) => (
            <div key={step.index} className="m-process-step">
              <span className="m-process-index">{step.index}</span>
              <h3>{step.name}</h3>
              <p className="small muted">{step.short}</p>
            </div>
          ))}
        </div>
        <Link href="/process" className="text-link">
          See the full process →
        </Link>
      </section>

      {/* 10. Start button */}
      <section className="m-section m-start" id="start" aria-label="Start a project">
        <div className="container m-start-inner">
          <div className="m-start-gear" aria-hidden="true">
            <Gear size={110} teeth={14} strokeWidth={1} />
          </div>
          <p className="eyebrow">Start button</p>
          <h2 className="display">Your idea is next in the machine.</h2>
          <p className="lede">Tell us what needs to change. We reply with scope, fit and timing within one working day.</p>
          <div className="cta-row m-start-cta">
            <Link className="button button--primary m-start-btn" href={contactHref} id="m-start-btn">
              Start your project
            </Link>
            <a className="button button--ghost" href={waHref} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </div>
          <p className="small muted">WhatsApp {SITE.phoneDisplay} · {SITE.email}</p>
        </div>
      </section>
    </div>
  );
}
