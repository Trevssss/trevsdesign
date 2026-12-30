import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PROJECTS } from '@/content/projects';
import { PROCESS_STEPS, FEEDBACK_RULES } from '@/content/process';
import { SERVICE_DETAILS, BUNDLES } from '@/content/services';
import { SITE, WHATSAPP_MESSAGE } from '@/content/site';
import { BUTTON } from '@/components/ui';
import { CropMarks, RegistrationTarget } from '@/components/shell/ShellEnhancements';
import { PressProofMotion } from '@/components/home/PressProofMotion';
import { SharedEstimator } from '@/components/estimator/SharedEstimator';

export default function HomePage() {
  return (
    <div>
      <PressProofMotion />

      {/* 1. The sheet */}
      <section className="gallery-room" id="sheet" aria-label="Introduction">
        <div className="container">
          <div className="press-sheet">
            <div className="sheet-inner crop-frame is-marked">
              <CropMarks />
              <p className="eyebrow">Proof 01 / {SITE.name}</p>
              <h1 className="display sheet-headline">
                <span className="pass-red">Posters that</span>
                <span className="pass-blue">stop people.</span>
                <span className="pass-red">Websites that</span>
                <span className="pass-blue">get them to act.</span>
              </h1>
              <p className="lede">{SITE.intro}</p>
              <div className="cta-row">
                <BUTTON variant="primary" asAnchor href="/contact">Get a free quote</BUTTON>
                <BUTTON variant="ghost" asAnchor href="/work">See the work</BUTTON>
              </div>
              <div className="colour-bar colour-bar--wide" aria-hidden="true"><span /><span /><span /><span /></div>
              <span className="sheet-meta">TD / LAGOS + WORLDWIDE</span>
            </div>
          </div>
          <div className="proof-strip">
            <p>We start with the decision.</p>
            <p>Clear timelines, milestones you can track.</p>
            <p>Local insight, global delivery standards.</p>
            <p>Bespoke by design.</p>
          </div>
        </div>
      </section>

      {/* 2. The pull */}
      <section className="gallery-room pull-scene" id="pull" aria-label="Selected work">
        <div className="container pull-inner">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
            <div>
              <p className="eyebrow">The pull / Five proofs</p>
              <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>Each piece started with something people needed to notice.</h2>
            </div>
            <Link href="/work" className="text-link">See all work →</Link>
          </div>
          <div className="pull-track" aria-label="Five portfolio proofs">
            {PROJECTS.map((p) => (
              <figure key={p.slug} className="proof-card">
                <CropMarks />
                <Link href={`/work/${p.slug}`} aria-label={`${p.title} — open case page`}>
                  <Image src={p.image} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 899px) 80vw, 340px" />
                </Link>
                <figcaption>
                  <strong>{p.title}</strong>
                  <span className="muted">{p.concept ? 'Studio concept' : 'Graphic work'}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="small muted">Studio concept work is labelled and is not a client-result claim.</p>
        </div>
      </section>

      {/* 3. Separation (centrepiece) */}
      <section className="gallery-room separation-scene" id="separation" aria-label="From poster to website">
        <div className="container">
          <p className="eyebrow">Separation / One system, two jobs</p>
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>A poster becomes a page when the same decisions carry across.</h2>
          <div className="separation-stage">
            <div className="layer-stack" aria-label="Poster layers: grid, colour, type, image">
              <CropMarks />
              <div className="layer layer--grid" data-layer="Grid"><span>Grid</span></div>
              <div className="layer layer--colour" data-layer="Colour"><span>Colour</span></div>
              <div className="layer layer--type" data-layer="Type"><span>Type</span></div>
              <div className="layer layer--image" data-layer="Image">
                <Image src="/portfolio-assets/why-nigeria.webp" alt="Black and white Why Nigeria poster" width={1400} height={1980} sizes="(max-width: 899px) 90vw, 460px" />
              </div>
            </div>
            <div>
              <div className="web-layout" aria-label="Website layout assembled from the same decisions">
                <div className="web-layout-bar" aria-hidden="true"><span /><span /><span /></div>
                <div className="web-layout-hero">
                  <div className="web-layout-block">Headline / Type</div>
                  <div className="web-layout-block">Image / Crop</div>
                </div>
                <div className="web-layout-cta">Get a free quote</div>
              </div>
              <p className="lede" style={{ marginTop: 'var(--space-4)' }}>Grid, colour, type and image are drawn as proof guides over the real poster. They become the structure of a working website. No invented source layers.</p>
              <Link href="/services" className="text-link">See how the two disciplines work together →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Three services + care */}
      <section className="gallery-room" id="services" aria-label="Services">
        <div className="container">
          <p className="eyebrow">Press objects / Services</p>
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>Pick one job, or build the brand and website together.</h2>
          <div className="service-objects">
            <article className="service-object">
              <div className="service-visual" aria-hidden="true">
                <div className="wireframe">
                  <div className="wireframe-line" />
                  <div className="wireframe-box">Page fills in</div>
                  <div className="wireframe-line" style={{ width: '60%' }} />
                </div>
              </div>
              <div>
                <p className="eyebrow">01 / Web design &amp; build</p>
                <h3 style={{ fontSize: 'var(--type-xl)' }}>Websites that clarify and convert.</h3>
                <p className="muted">Structure, conversion, build. Landing pages, business websites, CMS-ready builds, e-commerce and custom web apps. Every package includes responsive design, basic SEO structure and a handover checklist.</p>
                <div className="cta-row"><Link href="/services/web" className="button button--primary">View web packages</Link></div>
              </div>
            </article>

            <article className="service-object service-object--reverse">
              <div className="service-visual">
                <div className="construction-logo" aria-hidden="true">TD</div>
              </div>
              <div>
                <p className="eyebrow">02 / Logo &amp; brand identity</p>
                <h3 style={{ fontSize: 'var(--type-xl)' }}>A visual system built to carry the business forward.</h3>
                <p className="muted">Position, system, apply. Logo systems, colour and typography, mini guidelines, launch and social kits.</p>
                <div className="cta-row"><Link href="/services/brand" className="button button--primary">View brand packages</Link></div>
              </div>
            </article>

            <article className="service-object">
              <div className="service-visual" aria-hidden="true">
                <div className="flier-fold"><div>Poster</div><div>Feed</div><div>Story</div></div>
              </div>
              <div>
                <p className="eyebrow">03 / Flier, poster &amp; social</p>
                <h3 style={{ fontSize: 'var(--type-xl)' }}>Make the launch easy to notice and easy to understand.</h3>
                <p className="muted">Message, system, output. Single fliers, campaign packs, print-ready artwork and monthly social retainers.</p>
                <div className="cta-row"><Link href="/services/campaign" className="button button--primary">View campaign packages</Link></div>
              </div>
            </article>

            <article className="service-object service-object--reverse">
              <div className="service-visual" aria-hidden="true">
                <div className="wireframe" style={{ maxWidth: 240 }}><div className="wireframe-box">Care plan</div></div>
              </div>
              <div>
                <p className="eyebrow">04 / Website care</p>
                <h3 style={{ fontSize: 'var(--type-xl)' }}>Keep the site healthy after launch.</h3>
                <p className="muted">Care is ₦25,000/month for minor updates, backups and uptime monitoring. Growth care is ₦50,000/month and adds SEO fixes, reports and priority support. Domain and hosting are excluded.</p>
                <div className="cta-row"><Link href="/services/care" className="button button--ghost">View care plans</Link></div>
              </div>
            </article>
          </div>
          <p className="small muted" style={{ marginTop: 'var(--space-4)' }}>{BUNDLES.note}</p>
        </div>
      </section>

      {/* 5. Trevor */}
      <section className="gallery-room" id="trevor" aria-label="About Trevor Orji">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
            <RegistrationTarget size={44} />
            <p className="eyebrow" style={{ marginBottom: 0 }}>Studio / {SITE.founder}</p>
          </div>
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>You work with the person doing the work.</h2>
          <div className="trevor-grid">
            <div className="trevor-col">
              <p className="eyebrow">Graphic designer</p>
              <p>I make posters, campaign assets and identities around one clear message: editorial composition, print and social exports, on-brand campaign systems.</p>
            </div>
            <RegistrationTarget size={44} />
            <div className="trevor-col">
              <p className="eyebrow">Web developer</p>
              <p>I build fast, responsive, accessible front ends with clear conversion paths; performance-conscious, SEO and conversion-ready.</p>
            </div>
          </div>
          <p className="lede" style={{ marginTop: 'var(--space-4)' }}>“I design the message and build the experience that carries it.”</p>
          <Link href="/about" className="text-link">Read about the studio →</Link>
        </div>
      </section>

      {/* 6. Process */}
      <section className="gallery-room" id="process" aria-label="Process">
        <div className="container">
          <p className="eyebrow">Print run / Process</p>
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>You always know what happens next.</h2>
          <div className="process-ruler">
            {PROCESS_STEPS.map((step) => (
              <div key={step.index} className="process-stamp" data-stamp={`${step.index} · ${step.marker}`}>
                <h3 style={{ fontSize: 'var(--type-xl)', marginTop: 'var(--space-2)' }}>{step.name}</h3>
                <p className="small muted">{step.short}</p>
              </div>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 'var(--space-5)' }}>
            {FEEDBACK_RULES.title}. {FEEDBACK_RULES.text} Client feedback: within 3 working days. Revision response: within 5 working days.
          </p>
          <Link href="/process" className="text-link">See the full process →</Link>
        </div>
      </section>

      {/* 7. Estimate (shared job ticket) */}
      <section className="gallery-room" id="estimate" aria-label="Estimate">
        <div className="container">
          <p className="eyebrow">Job ticket / Estimate</p>
          <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>Price your project before we talk.</h2>
          <p className="lede">Answer one question at a time. The job ticket fills in beside you and carries into your enquiry.</p>
          <Suspense fallback={<p className="small muted">Loading estimator…</p>}>
            <SharedEstimator />
          </Suspense>
        </div>
      </section>

      {/* 8. Sign-off */}
      <section className="gallery-room" id="signoff" aria-label="Start a project">
        <div className="container">
          <div className="signoff-box">
            <div className="signoff-stamp">Approved to print</div>
            <p className="eyebrow" style={{ justifyContent: 'center' }}>Sign-off</p>
            <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>Tell us what needs to change.</h2>
            <p className="lede" style={{ marginInline: 'auto' }}>Reply with scope, fit and timing within one working day.</p>
            <div className="cta-row" style={{ justifyContent: 'center' }}>
              <BUTTON variant="primary" asAnchor href="/contact">Get a free quote</BUTTON>
              <BUTTON variant="ghost" asAnchor href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`} target="_blank" rel="noopener">Message on WhatsApp</BUTTON>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
