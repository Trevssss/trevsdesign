'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { startPrice } from '@/content/packages';
import { PaperStage, type Sheet } from './paper';
import { BrandMark, CarrierBag } from './BrandMark';
import { INKS, displayName, siteAddress } from './brand';

/** Paint order: the last poster is the one the camera walks into. */
const POSTERS = [
  { slug: 'misunderstood-editorial', alt: 'Editorial streetwear fashion poster in beige and brown', w: 760, h: 1075, rot: -5 },
  { slug: 'shindys-skincare', alt: 'Skincare promotion with pink products and flowers', w: 760, h: 428, rot: 3 },
  { slug: 'why-nigeria', alt: 'Black and white Why Nigeria poster', w: 760, h: 1075, rot: 5 },
  { slug: 'born-to-stand-out', alt: 'Red and white bold fashion collection poster', w: 1400, h: 1980, rot: -2 },
];

type Props = {
  name: string;
  setName: (v: string) => void;
  ink: number;
  setInk: (i: number) => void;
  contactHref: string;
};

export function WallFilm({ name, setName, ink, setInk, contactHref }: Props) {
  const film = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [orders, setOrders] = useState(0);
  const brand = displayName(name);

  useEffect(() => {
    const root = film.current;
    const stageEl = pin.current;
    const canvasEl = canvas.current;
    if (!root || !stageEl || !canvasEl) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = gsap.utils.selector(root);
      const wall = q('.wall-paint')[0] as HTMLElement;
      const frames = q('.wall-poster') as HTMLElement[];
      const cam = { push: 0, pan: 0, peel: 0 };
      const sheets: Sheet[] = [];
      let W = 1;
      let H = 1;
      let paper: PaperStage | null = null;
      let ready = false;
      let onScreen = true;
      let raf = 0;
      let dead = false;

      const measure = () => {
        W = stageEl.clientWidth;
        H = stageEl.clientHeight;
        frames.forEach((el, i) => {
          // keep the same objects so running tweens stay attached
          const sheet = (sheets[i] ??= { x: 0, y: 0, w: 1, h: 1, r: 0, z: 0, paste: 0, lift: 0 });
          Object.assign(sheet, {
          x: el.offsetLeft + el.offsetWidth / 2 - W / 2,
          y: H / 2 - (el.offsetTop + el.offsetHeight / 2),
          w: el.offsetWidth,
          h: el.offsetHeight,
          r: (-POSTERS[i].rot * Math.PI) / 180,
          z: i * 2,
          });
        });
        paper?.resize(W, H, Math.min(window.devicePixelRatio || 1, W < 800 ? 1.75 : 2));
      };

      const camera = () => {
        const s = sheets[sheets.length - 1];
        const cover = Math.max(W / s.w, H / s.h) * 1.04;
        const zoom = Math.pow(cover, cam.push);
        const k = cam.push === 0 ? 0 : (1 - 1 / zoom) / (1 - 1 / cover);
        // travel from the top of the poster to the bottom once it fills the screen
        const roomX = Math.max(0, (s.w * cover - W) / 2 / cover);
        const roomY = Math.max(0, (s.h * cover - H) / 2 / cover);
        const px = -roomX * 0.8 + roomX * 1.6 * cam.pan;
        const py = roomY * 0.94 - roomY * 1.88 * cam.pan;
        const c = Math.cos(s.r);
        const n = Math.sin(s.r);
        return { zoom, x: (s.x + px * c - py * n) * k, y: (s.y + px * n + py * c) * k, r: s.r * cam.push };
      };

      const render = () => {
        if (!sheets.length) return;
        const c = camera();
        wall.style.transform = cam.push > 0
          ? `scale(${c.zoom}) rotate(${c.r}rad) translate(${-c.x}px, ${c.y}px)`
          : '';
        if (!ready || !paper) return;
        if (cam.peel >= 1) paper.clear();
        else paper.draw(sheets, { camera: c, peel: cam.peel, time: performance.now() / 1000 });
      };
      const loop = () => {
        raf = 0;
        if (!onScreen || dead) return;
        render();
        // the breeze only needs frames while the wall is visible
        if (cam.peel < 1) raf = requestAnimationFrame(loop);
      };
      const wake = () => { if (!raf && onScreen && !dead) raf = requestAnimationFrame(loop); };

      measure();
      paper = PaperStage.create(canvasEl);
      if (paper) {
        paper.resize(W, H, Math.min(window.devicePixelRatio || 1, W < 800 ? 1.75 : 2));
        paper.load(POSTERS.map((p) => `/wall/${p.slug}.webp`)).then(() => {
          if (dead) return;
          ready = true;
          root.classList.add('is-live');
          // paste the posters up one after another, or skip it if the page opened mid-scroll
          if (cam.push > 0) sheets.forEach((s) => (s.paste = 1));
          else sheets.forEach((_, i) => {
            const st = { v: 0.02 };
            gsap.to(st, { v: 1, duration: 1.15, delay: 0.1 + i * 0.22, ease: 'power2.inOut', onUpdate: () => { sheets[i].paste = st.v; } });
          });
          wake();
        }).catch(() => root.classList.add('is-still'));
      } else {
        root.classList.add('is-still');
      }

      // Corners lift under the pointer.
      const lifts = frames.map((el, i) => {
        const on = () => gsap.to(sheets[i], { lift: 1, duration: 0.6, ease: 'power3.out' });
        const off = () => gsap.to(sheets[i], { lift: 0, duration: 0.9, ease: 'elastic.out(1, 0.6)' });
        el.addEventListener('pointerenter', on);
        el.addEventListener('pointerleave', off);
        el.addEventListener('focus', on);
        el.addEventListener('blur', off);
        return () => {
          el.removeEventListener('pointerenter', on);
          el.removeEventListener('pointerleave', off);
          el.removeEventListener('focus', on);
          el.removeEventListener('blur', off);
        };
      });

      const tile = q('.kit-tile')[0] as HTMLElement;
      const actBg = q('.act-field')[0] as HTMLElement;
      // Where the brand tile sits when the kit is laid out, ignoring transforms.
      const flood = { v: 0 };
      let edge = [0, 0, 0, 0];
      const measureTile = () => {
        let x = 0;
        let y = 0;
        let el: HTMLElement | null = tile;
        while (el && el !== stageEl) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent as HTMLElement | null; }
        edge = [y, W - x - tile.offsetWidth, H - y - tile.offsetHeight, x];
      };
      const paintFlood = () => {
        actBg.style.clipPath = `inset(${edge.map((e) => `${(e * (1 - flood.v)).toFixed(1)}px`).join(' ')})`;
      };
      measureTile();

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.5, onUpdate: wake },
      });

      // 1. Stop: walk into the poster
      tl.to(q('.hero-copy, .wall-hint'), { autoAlpha: 0, y: -30, duration: 0.35 }, 0.05)
        .to(cam, { push: 1, duration: 1.3, ease: 'power2.inOut' }, 0.05)
        .set(q('.scene-kit'), { visibility: 'visible' }, 1.4)
        .set(q('.scene-wall'), { visibility: 'hidden' }, 1.4)
        .to(cam, { pan: 1, duration: 1.5, ease: 'power1.inOut' }, 1.2)
        .fromTo(q('.cap-stop'), { yPercent: 130, rotation: 5 }, { yPercent: 0, rotation: -1.5, duration: 0.4, ease: 'power3.out' }, 1.35)
        .to(q('.cap-stop'), { yPercent: 140, rotation: -6, duration: 0.35, ease: 'power2.in' }, 2.45);

      // 2. Remember: the poster peels off and the brand kit is underneath
      tl.to(cam, { peel: 1, duration: 1.3, ease: 'power1.inOut' }, 2.7)
        .fromTo(q('.scene-kit .line > span'), { yPercent: 110 }, { yPercent: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, 3.15)
        .fromTo(q('.kit-copy > *:not(h2)'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08 }, 3.5)
        .fromTo(q('.kit-piece'), {
          x: (i) => [0, 260, 340, 200, -120][i % 5],
          y: (i) => ['70vh', '-50vh', '20vh', '80vh', '90vh'][i % 5],
          rotation: (i) => [-14, 22, -18, 26, -20][i % 5],
          autoAlpha: 0,
        }, { x: 0, y: 0, rotation: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out' }, 3.2)
        .fromTo(q('.scene-kit .draw'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, stagger: 0.1 }, 3.6);

      // 3. Act: the brand colour floods the screen and becomes the website
      tl.to(q('.kit-tile > *'), { autoAlpha: 0, duration: 0.2 }, 4.8)
        .set(actBg, { visibility: 'visible' }, 5)
        .to(flood, { v: 1, duration: 0.8, ease: 'power2.inOut', onUpdate: paintFlood }, 5)
        .set(q('.scene-act'), { visibility: 'visible' }, 5.45)
        .set(q('.scene-kit'), { visibility: 'hidden' }, 5.8)
        .fromTo(q('.phone'), { y: '100vh', rotation: 14 }, { y: 0, rotation: 0, duration: 0.9, ease: 'power3.out' }, 5.45)
        .fromTo(q('.scene-act .line > span'), { yPercent: 110 }, { yPercent: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, 5.6)
        .fromTo(q('.act-copy > *:not(h2)'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08 }, 5.95)
        .to(q('.phone-page'), { yPercent: -36, duration: 0.8, ease: 'power1.inOut' }, 6.4)
        .fromTo(q('.slip'), { x: 160, rotation: 16, autoAlpha: 0 }, { x: 0, rotation: 0, autoAlpha: 1, duration: 0.45, ease: 'back.out(1.6)' }, 7)
        .to({}, { duration: 0.7 });

      const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) wake(); });
      io.observe(root);
      const ro = new ResizeObserver(() => { measure(); measureTile(); paintFlood(); wake(); });
      ro.observe(stageEl);
      const lost = (e: Event) => { e.preventDefault(); ready = false; root.classList.remove('is-live'); root.classList.add('is-still'); };
      canvasEl.addEventListener('webglcontextlost', lost);

      return () => {
        dead = true;
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        lifts.forEach((f) => f());
        canvasEl.removeEventListener('webglcontextlost', lost);
        paper?.destroy();
        wall.style.transform = '';
        root.classList.remove('is-live', 'is-still');
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="film" ref={film} aria-label="What Trevs Design does">
      <div className="film-pin" ref={pin}>
        {/* The brand kit sits behind the wall, so it is there when the poster peels away. */}
        <div className="scene scene-kit">
          <div className="kit-copy">
            <h2 className="shout">
              <span className="line"><span>Make them</span></span>
              <span className="line"><span>remember.</span></span>
            </h2>
            <p className="film-text">
              A poster wins one look. A brand makes the second one easier: the same mark, colours and type on everything you put out.
              Try it with your own name.
            </p>
            <div className="kit-field">
              <label htmlFor="kit-name">Business name</label>
              <input id="kit-name" value={name} maxLength={22} placeholder="Your Name Here" autoComplete="organization" onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="kit-inks" role="group" aria-label="Brand colour">
              {INKS.map((k, i) => (
                <button key={k.name} type="button" aria-label={k.name} aria-pressed={ink === i} style={{ background: k.a, color: k.b }} onClick={() => setInk(i)} />
              ))}
            </div>
            <Link className="film-link" href="/services/brand">Logos and identity, from {startPrice('starter-logo')}</Link>
          </div>
          <div className="kit-board" aria-hidden="true">
            <div className="kit-piece kit-tile">
              <BrandMark name={brand} />
              <strong>{brand}</strong>
            </div>
            <div className="kit-piece kit-construct"><BrandMark name={brand} construct /></div>
            <div className="kit-piece kit-type"><b>Aa</b><span>{brand}</span></div>
            <div className="kit-piece kit-swatches"><i /><i /><i /></div>
            <div className="kit-piece kit-bag"><CarrierBag name={brand} /></div>
          </div>
        </div>

        <div className="act-field" aria-hidden="true" />
        <div className="scene scene-act">
          <div className="act-copy">
            <h2 className="shout">
              <span className="line"><span>Make them</span></span>
              <span className="line"><span>act.</span></span>
            </h2>
            <p className="film-text">
              They searched the name. The website answers the question they came with, then puts one clear button in front of them.
              This one works. Press it.
            </p>
            <Link className="film-link" href="/services/web">Websites, from {startPrice('landing-page')}</Link>
          </div>
          <div className="phone-wrap">
            <div className="phone">
              <div className="phone-screen">
                <div className="phone-bar">{siteAddress(name)}</div>
                <div className="phone-page">
                  <div className="phone-hero">
                    <BrandMark name={brand} />
                    <strong>{brand}</strong>
                    <span>Open for orders</span>
                  </div>
                  <div className="phone-goods" aria-hidden="true">
                    <CarrierBag name={brand} />
                    <div><BrandMark name={brand} /></div>
                  </div>
                  <p>Choose what you want. We will confirm on WhatsApp.</p>
                  <div className="phone-strip" aria-hidden="true">New this week</div>
                  <div className="phone-goods phone-goods--last" aria-hidden="true">
                    <div><BrandMark name={brand} /></div>
                    <CarrierBag name={brand} />
                  </div>
                </div>
                <button type="button" className="phone-cta" onClick={() => setOrders((n) => n + 1)}>Order now</button>
              </div>
            </div>
            <div className="slip" role="status">
              <span>{orders === 0 ? 'Demo order' : `Demo order ${orders}`}</span>
              <strong>{orders === 0 ? 'Waiting for a tap' : 'New order received'}</strong>
              <small>{brand}</small>
            </div>
          </div>
        </div>

        <div className="scene scene-wall">
          <div className="wall-paint">
            <h1 className="shout wall-type">
              <span>Make them</span> <span>stop.</span>
            </h1>
            <p className="stencil" aria-hidden="true">Post no bill</p>
            {POSTERS.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className={`wall-poster wall-poster--${p.slug.split('-')[0]}`} style={{ rotate: `${p.rot}deg` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/wall/${p.slug}.webp`} alt={p.alt} width={p.w} height={p.h} fetchPriority="high" />
              </Link>
            ))}
          </div>
          <div className="hero-copy">
            <p>
              Trevs Design makes posters that stop people and websites that get them to act. Brands, campaigns and sites for businesses in
              Nigeria and abroad.
            </p>
            <div className="hero-actions">
              <Link className="button button--primary" href={contactHref}>Get a free quote</Link>
              <Link className="film-link" href="/work">See the work</Link>
            </div>
          </div>
        </div>

        <canvas ref={canvas} className="film-paper" aria-hidden="true" />

        <div className="cap cap-stop">
          <h2>Someone is walking past.</h2>
          <p>
            You get one look. So we lead with one message, set it big, and cut whatever competes with it. This poster was designed to be
            read in a crowded feed.
          </p>
          <Link className="film-link" href="/services/campaign">Fliers and campaigns, from {startPrice('single-flier')}</Link>
        </div>
      </div>
    </section>
  );
}
