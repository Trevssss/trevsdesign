'use client';

import { useEffect } from 'react';

/**
 * GSAP + ScrollTrigger scenes: transform and opacity only, native scrolling,
 * clear exits, reduced-motion and no-JS show the finished stills.
 */
export function PressProofMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Phones get stacked, shorter, lighter stills; reduced motion gets finished stills.
    if (reduced || window.innerWidth < 900) return;
    let cleanup = () => {};
    let cancelled = false;
    let started = false;

    const start = () => {
      if (started || cancelled) return;
      started = true;
      window.removeEventListener('scroll', start);
      window.removeEventListener('resize', start);
      void run();
    };

    const run = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        // Scene 1: crop marks draw in, two colour passes slide into register.
        const sheet = document.querySelector('.sheet-inner');
        if (sheet) {
          gsap.fromTo(sheet.querySelectorAll('.crop-corner'),
            { opacity: 0, scale: 0.4 },
            { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out' });
          gsap.fromTo(sheet.querySelectorAll('.pass-red, .pass-blue'),
            { opacity: 0, x: (i) => (i === 0 ? -14 : 14) },
            { opacity: 1, x: 0, duration: 0.35, stagger: 0.06, ease: 'power3.out' });
        }

        // Scene 2: camera moves across the proofs within its own scroll range, then exits cleanly.
        const pull = document.querySelector('.pull-track');
        const pullScene = document.querySelector('.pull-scene');
        if (pull && pullScene && window.innerWidth >= 900) {
          const distance = Math.max(0, pull.scrollWidth - pull.clientWidth);
          if (distance > 0) {
            gsap.fromTo(pull,
              { x: 0 },
              {
                x: -distance,
                ease: 'none',
                scrollTrigger: {
                  trigger: pullScene,
                  start: 'top top+=80',
                  end: () => `+=${Math.max(500, distance)}`,
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              });
          }
        }

        // Scene 3: separation layers drift in depth, then the layout resolves.
        const layers = Array.from(document.querySelectorAll<HTMLElement>('.layer'));
        if (layers.length) {
          gsap.fromTo(layers,
            { opacity: 0.25, z: -40, y: 18 },
            {
              opacity: 1, z: 0, y: 0, stagger: 0.1, ease: 'power2.out', immediateRender: false,
              scrollTrigger: { trigger: '.separation-stage', start: 'top 75%', end: 'center center', scrub: 0.5 },
            });
        }

        // Scene 6: each stage stamps in as it crosses the ruler (transform only).
        gsap.utils.toArray<HTMLElement>('.process-stamp').forEach((el) => {
          gsap.fromTo(el,
            { y: 14 },
            {
              y: 0, duration: 0.4, ease: 'power2.out', immediateRender: false,
              scrollTrigger: { trigger: el, start: 'top 85%' },
            });
        });

        // Scene 7: job ticket lines resolve one by one (transform only).
        gsap.utils.toArray<HTMLElement>('.ticket-line').forEach((el, i) => {
          gsap.fromTo(el,
            { x: -10 },
            {
              x: 0, duration: 0.35, delay: i * 0.04, ease: 'power2.out', immediateRender: false,
              scrollTrigger: { trigger: '.ticket', start: 'top 80%' },
            });
        });
      });

      cleanup = () => ctx.revert();
    };

    window.addEventListener('scroll', start, { passive: true });
    const idle = (window as any).requestIdleCallback
      ? (window as any).requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 900);

    return () => {
      cancelled = true;
      window.removeEventListener('scroll', start);
      (window as any).cancelIdleCallback?.(idle);
      window.clearTimeout(idle);
      cleanup();
    };
  }, []);

  return null;
}
