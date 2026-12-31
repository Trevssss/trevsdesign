'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { addOnsFor, calculateEstimate, normaliseScope, renderOptions, serviceLabel, suggestAddOns, type Scope } from '@/lib/pricing';
import { ESTIMATOR_KINDS, ESTIMATOR_SERVICES, FINISHES, RUSH_RATE, SIZE_RULES, getPackage, type AddOn, type EstimatorService } from '@/content/packages';
import { naira } from '@/lib/money';
import { SITE } from '@/content/site';
import { BUTTON } from '@/components/ui';

const STEPS = ['Service', 'Scope', 'Extras', 'Brief', 'Ticket'];
const HEADINGS = ['What do you need?', 'How big is the job?', 'What should it also do?', 'Describe it in your own words', 'Your job ticket'];

const EXTRAS_HINT: Record<EstimatorService, string> = {
  website: 'Tick anything the site needs. Each one adds to the ticket as you go.',
  branding: 'Tick anything else that should carry the brand.',
  graphics: 'Tick anything else the campaign needs.',
  bundle: 'Tick anything the site or the brand also needs.',
};

export function SharedEstimator({ compact = false }: { compact?: boolean }) {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [scope, setScope] = useState<Scope | null>(null);
  const [brief, setBrief] = useState('');
  const [copied, setCopied] = useState(false);

  // A shared estimate link restores the whole ticket.
  useEffect(() => {
    const service = ESTIMATOR_SERVICES.find((s) => s.value === params.get('service'))?.value;
    if (service) {
      setScope(normaliseScope({
        service,
        kind: params.get('kind') ?? undefined,
        size: Number(params.get('size')) || undefined,
        finish: params.get('finish') ?? undefined,
        addOns: params.get('extras')?.split('.') ?? [],
        timeline: params.get('timeline') === 'rush' ? 'rush' : 'normal',
      }));
    }
    const q = params.get('brief');
    if (q) setBrief(q);
  }, [params]);

  const change = (patch: Partial<Scope>) => {
    setCopied(false);
    setScope((prev) => (prev ? normaliseScope({ ...prev, ...patch }) : prev));
  };
  const chooseService = (service: EstimatorService) => {
    setCopied(false);
    setScope((prev) => (prev?.service === service ? prev : normaliseScope({ service, timeline: prev?.timeline })));
  };
  const toggle = (key: string) => {
    if (!scope) return;
    change({ addOns: scope.addOns.includes(key) ? scope.addOns.filter((k) => k !== key) : [...scope.addOns, key] });
  };

  const estimate = useMemo(() => (scope ? calculateEstimate(scope) : null), [scope]);
  const total = estimate?.total ?? 0;
  const extras = scope ? addOnsFor(scope.service, scope.kind) : [];
  const suggested = scope ? suggestAddOns(brief, scope.service, scope.kind) : [];
  const size = scope ? SIZE_RULES[scope.kind] : undefined;
  const summary = estimate ? estimate.lines.map((l) => l.label).join(', ') : '';

  const shareUrl = () => {
    if (!scope) return '';
    const q = new URLSearchParams({ service: scope.service, kind: scope.kind, size: String(scope.size), finish: scope.finish, timeline: scope.timeline });
    if (scope.addOns.length) q.set('extras', scope.addOns.join('.'));
    if (brief.trim()) q.set('brief', brief.trim());
    return `${SITE.url}/estimate?${q.toString()}`;
  };

  const whatsappUrl = scope
    ? `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(`Hello Trevs Design, I built an estimate for ${serviceLabel(scope.service)}: ${summary}. Planning estimate: ${naira(total)}.`)}`
    : '';

  const contactUrl = (price: number, label: string) =>
    `/contact?${new URLSearchParams({ service: scope?.service ?? 'website', option: label, estimate: String(price), scope: summary })}`;

  const extraRow = (a: AddOn) => (
    <li key={a.key}>
      <label className="extra">
        <input type="checkbox" checked={!!scope?.addOns.includes(a.key)} onChange={() => toggle(a.key)} />
        <span className="extra-text"><strong>{a.name}</strong><span className="small muted">{a.note}</span></span>
        <span className="extra-price">+{naira(a.price)}</span>
      </label>
    </li>
  );

  const nav = (label = 'Next →') => (
    <div className="cta-row">
      {step > 0 && <BUTTON variant="ghost" onClick={() => setStep(step - 1)}>← Back</BUTTON>}
      <BUTTON variant="primary" disabled={!scope} onClick={() => setStep(step + 1)}>{label}</BUTTON>
    </div>
  );

  return (
    <div className="gallery-grid" style={{ alignItems: 'start' }}>
      <div style={{ gridColumn: 'span 7' }}>
        <div className="estimator-tabs">
          {STEPS.map((label, i) => (
            <button key={label} type="button" onClick={() => setStep(i)} className="work-filter" aria-pressed={step === i} disabled={i > 0 && !scope}>
              {label}
            </button>
          ))}
        </div>
        <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>{HEADINGS[step]}</h2>

        {step === 0 && (
          <>
            <p className="lede">No price is shown until you choose a service.</p>
            <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
              {ESTIMATOR_SERVICES.map((s) => (
                <BUTTON key={s.value} variant={scope?.service === s.value ? 'primary' : 'ghost'} onClick={() => chooseService(s.value)}>
                  {s.label}
                </BUTTON>
              ))}
            </div>
            {nav()}
          </>
        )}

        {step === 1 && scope && (
          <>
            <fieldset className="kinds">
              <legend className="field-label">Type of project</legend>
              {ESTIMATOR_KINDS[scope.service].map((slug) => {
                const pkg = getPackage(slug);
                return (
                  <label key={slug} className="extra">
                    <input type="radio" name="est-kind" checked={scope.kind === slug} onChange={() => change({ kind: slug })} />
                    <span className="extra-text"><strong>{pkg.name}</strong><span className="small muted">{pkg.includes.slice(0, 3).join(', ')}</span></span>
                    <span className="extra-price">{naira(pkg.priceMin)}</span>
                  </label>
                );
              })}
            </fieldset>
            {size && (
              <div className="estimator-step">
                <label className="field-label" htmlFor="est-size">{size.label}</label>
                <select className="input" id="est-size" value={scope.size} onChange={(e) => change({ size: Number(e.target.value) })}>
                  {size.options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}{o.value > size.included ? ` (+${naira((o.value - size.included) * size.each)})` : ' (included)'}</option>
                  ))}
                </select>
              </div>
            )}
            <div className="estimator-step">
              <label className="field-label" htmlFor="est-finish">Design finish</label>
              <select className="input" id="est-finish" value={scope.finish} onChange={(e) => change({ finish: e.target.value })}>
                {FINISHES.map((f) => <option key={f.value} value={f.value}>{f.label}{f.rate ? ` (+${f.rate * 100}%)` : ' (included)'}</option>)}
              </select>
            </div>
            <div className="estimator-step">
              <label className="field-label" htmlFor="est-timeline">Timeline</label>
              <select className="input" id="est-timeline" value={scope.timeline} onChange={(e) => change({ timeline: e.target.value as Scope['timeline'] })}>
                <option value="normal">Normal delivery</option>
                <option value="rush">Rush delivery (+{RUSH_RATE * 100}%)</option>
              </select>
            </div>
            {nav()}
          </>
        )}

        {step === 2 && scope && (
          <>
            <p className="lede">{EXTRAS_HINT[scope.service]}</p>
            <ul className="extras">{extras.map(extraRow)}</ul>
            {nav()}
          </>
        )}

        {step === 3 && scope && (
          <>
            <p className="lede">Optional. If your brief mentions something we charge for, it shows up here and you decide whether to add it.</p>
            <div className="estimator-step">
              <label className="field-label" htmlFor="est-brief">Project brief</label>
              <textarea className="input" id="est-brief" rows={5} value={brief} onChange={(e) => { setBrief(e.target.value); setCopied(false); }} placeholder="Example: a website for my fashion brand with booking, a blog and a newsletter." />
            </div>
            <div aria-live="polite">
              {suggested.length > 0 && (
                <>
                  <p className="field-label">Your brief mentions</p>
                  <ul className="extras">{suggested.map(extraRow)}</ul>
                </>
              )}
            </div>
            {nav('See estimate →')}
          </>
        )}

        {step === 4 && scope && (
          <>
            <p className="small muted">This is a planning estimate, not a contract. Final scope and timelines are confirmed after a short discovery call.</p>
            <div className="option-cards">
              {renderOptions(total).map((opt) => (
                <div key={opt.key} className={`option-card${opt.recommended ? ' option-card--recommended' : ''}`}>
                  <strong>{opt.label}</strong>
                  <span className="price">{naira(opt.price)}</span>
                  <p className="small muted" style={{ margin: 0 }}>{opt.note}</p>
                  <ul className="check-list small" style={{ margin: 0 }}>
                    {opt.benefits.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  <Link href={contactUrl(opt.price, opt.label)} className="button button--primary" style={{ marginTop: 'auto' }}>
                    Choose {opt.label}
                  </Link>
                </div>
              ))}
            </div>
            <div className="cta-row" style={{ marginTop: 'var(--space-4)' }}>
              <BUTTON variant="ghost" onClick={() => setStep(3)}>← Back</BUTTON>
              <button type="button" className="text-link" onClick={async () => {
                try { await navigator.clipboard.writeText(shareUrl()); setCopied(true); } catch { setCopied(false); }
              }}>{copied ? 'Link copied' : 'Copy estimate link'}</button>
              <a className="text-link" href={whatsappUrl} target="_blank" rel="noopener">Send on WhatsApp</a>
            </div>
          </>
        )}
      </div>

      <div className="ticket-col" style={{ gridColumn: 'span 5' }}>
        <div className="ticket" aria-live="polite">
          <h3 style={{ marginBottom: 'var(--space-3)' }}>{scope ? serviceLabel(scope.service) : 'Not priced yet'}</h3>
          {estimate?.lines.map((l) => (
            <div key={l.label} className="ticket-line"><span>{l.label}</span><strong>{naira(l.amount)}</strong></div>
          ))}
          <div className="ticket-total">
            <span style={{ fontWeight: 700 }}>Planning estimate</span>
            <span className="price">{estimate ? naira(total) : '—'}</span>
          </div>
          {!compact && <p className="small muted" style={{ marginTop: 'var(--space-3)', marginBottom: 0 }}>Your ticket fills in the enquiry form when you choose an option on the last step.</p>}
        </div>
      </div>
    </div>
  );
}
