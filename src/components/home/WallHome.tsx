'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '@/content/projects';
import { startPrice } from '@/content/packages';
import { PROCESS_STEPS } from '@/content/process';
import { SITE, whatsappLink } from '@/content/site';
import { WallFilm } from './WallFilm';
import { INKS } from './brand';
import './home.css';

// The estimator sits far below the fold, so its code loads when the visitor gets close.
const SharedEstimator = dynamic(() => import('@/components/estimator/SharedEstimator').then((m) => m.SharedEstimator), {
  ssr: false,
  loading: () => <p className="muted">Loading the estimator. You can also <a className="text-link" href="/estimate">open it on its own page</a>.</p>,
});

const JOBS = [
  { verb: 'Stop', what: 'Fliers, posters and social campaigns', price: `From ${startPrice('single-flier')}`, href: '/services/campaign' },
  { verb: 'Remember', what: 'Logos and full brand identity', price: `From ${startPrice('starter-logo')}`, href: '/services/brand' },
  { verb: 'Act', what: 'Landing pages, business sites and shops', price: `From ${startPrice('landing-page')}`, href: '/services/web' },
  { verb: 'Stay', what: 'Updates, backups and monitoring after launch', price: `From ${startPrice('care')} a month`, href: '/services/care' },
];

/** Each piece gets a field taken from its own artwork. */
const FIELDS: Record<string, { bg: string; fg: string }> = {
  'misunderstood-editorial': { bg: '#A9A8A4', fg: '#141311' },
  'born-to-stand-out': { bg: '#4A0604', fg: '#FFD9A8' },
  'why-nigeria': { bg: '#0C0C0C', fg: '#F4F2EC' },
  'quant-interface': { bg: '#06131F', fg: '#4FE08C' },
  'shindys-skincare': { bg: '#F6CFD6', fg: '#43101E' },
};

const QUOTE = 'I design the message and build the experience that carries it.';

export function WallHome() {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [name, setName] = useState('');
  const [ink, setInk] = useState(0);
  const [estimator, setEstimator] = useState(false);
  const typed = name.trim();
  const contactHref = typed ? `/contact?name=${encodeURIComponent(typed)}` : '/contact';
  const waHref = whatsappLink(typed ? `Hello Trevs Design, I want to talk about ${typed}` : undefined);

  useEffect(() => {
    if (!panel.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setEstimator(true); io.disconnect(); } }, { rootMargin: '900px 0px' });
    io.observe(panel.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root.current);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const all = <T extends Element>(s: string) => gsap.utils.toArray<T>(s);

      // Pasted pieces: each sheet covers the last, which sinks back into the wall.
      const pieces = all<HTMLElement>('.piece');
      pieces.forEach((piece, i) => {
        const art = piece.querySelector('.piece-art');
        gsap.fromTo(art, { rotation: i % 2 ? 7 : -7, yPercent: 24 }, {
          rotation: i % 2 ? 1.5 : -1.5, yPercent: 0, ease: 'power2.out',
          scrollTrigger: { trigger: piece, start: 'top bottom', end: 'top top', scrub: 0.4 },
        });
        const next = pieces[i + 1];
        if (next) gsap.to(piece.querySelector('.piece-sheet'), {
          scale: 0.92, yPercent: -4, ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true },
        });
      });

      all<HTMLElement>('.job').forEach((job, i) => {
        gsap.from(job.querySelector('.job-verb'), {
          xPercent: i % 2 ? 22 : -8, ease: 'none',
          scrollTrigger: { trigger: job, start: 'top bottom', end: 'top 45%', scrub: 0.4 },
        });
      });

      gsap.fromTo('.quote-word', { opacity: 0.42 }, {
        opacity: 1, stagger: 0.12, ease: 'none',
        scrollTrigger: { trigger: '.trevor-quote', start: 'top 78%', end: 'bottom 48%', scrub: 0.3 },
      });

      gsap.fromTo('.paste-stroke path', { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, ease: 'none',
        scrollTrigger: { trigger: '.days', start: 'top 72%', end: 'bottom 55%', scrub: 0.5 },
      });
      gsap.from('.day', {
        y: 60, autoAlpha: 0, stagger: 0.2, ease: 'power2.out',
        scrollTrigger: { trigger: '.days', start: 'top 74%', end: 'bottom 62%', scrub: 0.5 },
      });

      // The last sheet unrolls onto an empty patch of wall.
      gsap.fromTo('.space-sheet', { clipPath: 'inset(0% 0% 100% 0%)', y: -40 }, {
        clipPath: 'inset(0% 0% 0% 0%)', y: 0, ease: 'none',
        scrollTrigger: { trigger: '.space', start: 'top 62%', end: 'top 8%', scrub: 0.4 },
      });
      gsap.fromTo('.space-roll', { top: '0%', scaleY: 1.5 }, {
        top: '100%', scaleY: 0.2, ease: 'none',
        scrollTrigger: { trigger: '.space', start: 'top 62%', end: 'top 8%', scrub: 0.4 },
      });
    });
    return () => mm.revert();
  }, []);

  // Late content changes the page height, so the scroll positions need measuring again.
  useEffect(() => { if (estimator) { const t = setTimeout(() => ScrollTrigger.refresh(), 600); return () => clearTimeout(t); } }, [estimator]);

  return (
    <div className="home" ref={root} style={{ '--b1': INKS[ink].a, '--b2': INKS[ink].b } as React.CSSProperties}>
      <WallFilm name={name} setName={setName} ink={ink} setInk={setInk} contactHref={contactHref} />

      <section className="pieces" id="work" aria-labelledby="pieces-title">
        <div className="pieces-head container">
          <h2 id="pieces-title" className="shout">Off the wall</h2>
          <p className="film-text">
            Five pieces, each with the problem it had to solve. Four are studio concepts and say so. Shindy’s Skincare is graphic work.
          </p>
        </div>
        {PROJECTS.map((p) => (
          <article key={p.slug} className={`piece${p.width > p.height ? ' piece--wide' : ''}`}>
            <div className="piece-sheet" style={{ background: FIELDS[p.slug]?.bg, color: FIELDS[p.slug]?.fg }}>
              <Link href={`/work/${p.slug}`} className="piece-art" tabIndex={-1} aria-hidden="true">
                <Image src={p.image} alt="" width={p.width} height={p.height} sizes="(max-width: 899px) 80vw, 50vw" />
              </Link>
              <div className="piece-copy">
                <p className="piece-kind">{p.categoryLabel}, {p.concept ? 'studio concept' : 'graphic work'}</p>
                <h3 className="shout">{p.title}</h3>
                <dl>
                  <div><dt>Problem</dt><dd>{p.problem}</dd></div>
                  <div><dt>Response</dt><dd>{p.response}</dd></div>
                </dl>
                <Link href={`/work/${p.slug}`} className="film-link">Read the case<span className="sr-only"> for {p.title}</span></Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="jobs" id="services" aria-labelledby="jobs-title">
        <div className="container">
          <h2 id="jobs-title" className="jobs-title">Pick the job you need done. Book two together and the web and brand bundle costs a little less.</h2>
        </div>
        <ul>
          {JOBS.map((j) => (
            <li key={j.verb} className="job">
              <Link href={j.href}>
                <span className="job-verb shout">{j.verb}</span>
                <span className="job-what">{j.what}</span>
                <span className="job-price">{j.price}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="estimate-band" id="estimate" aria-labelledby="estimate-title">
        <div className="container">
          <h2 id="estimate-title" className="shout">Know the price before you say hello</h2>
          <p className="lede">Choose a service, set the scope, tick the extras and read the planning estimate. No email address needed.</p>
          <div ref={panel} className="estimate-panel">{estimator && <SharedEstimator />}</div>
        </div>
      </section>

      <section className="trevor" id="trevor" aria-labelledby="trevor-title">
        <div className="container">
          <h2 id="trevor-title" className="trevor-title">{SITE.founder} leads every project</h2>
          <blockquote className="trevor-quote shout" aria-label={QUOTE}>
            {QUOTE.split(' ').map((w, i) => <span key={i} className="quote-word" aria-hidden="true">{w} </span>)}
          </blockquote>
          <div className="trevor-notes">
            <p>
              Hire a designer and a developer separately and one of them has to guess what the other meant. Here the same person does both, so
              the website matches the poster and the button sits where the message ends.
            </p>
            <p>
              You talk to Trevor from the first question to the final files. If a project needs a specialist, Trevor brings one in and stays in
              charge of the work. <Link className="text-link" href="/about">About the studio</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="days-band" aria-labelledby="days-title">
        <div className="container">
          <h2 id="days-title" className="shout">You always know what happens next</h2>
          <div className="days">
            <svg className="paste-stroke" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-20 70C120 20 220 30 330 110S560 260 680 170 900 20 1010 110s120 130 220 90" pathLength={1} />
            </svg>
            <ol>
              {PROCESS_STEPS.map((s) => (
                <li key={s.index} className="day">
                  <span>{s.marker}</span>
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                </li>
              ))}
            </ol>
          </div>
          <Link className="text-link" href="/process">The full process, with response times</Link>
        </div>
      </section>

      <section className="space" id="start" aria-labelledby="space-title">
        <p className="stencil" aria-hidden="true">Post no bill</p>
        <div className="space-frame">
          <div className="space-sheet">
            <h2 id="space-title" className="shout">{typed ? <>This space is for {typed}</> : 'This space is yours'}</h2>
            <p>Tell us what needs to change. We reply with scope, fit and timing within one working day.</p>
            <div className="hero-actions">
              <Link className="button button--primary" href={contactHref}>Start your project</Link>
              <a className="film-link" href={waHref} target="_blank" rel="noopener noreferrer">WhatsApp {SITE.phoneDisplay}</a>
            </div>
          </div>
          <div className="space-roll" aria-hidden="true" />
        </div>
      </section>
    </div>
  );
}
