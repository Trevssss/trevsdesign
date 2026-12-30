'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { analysePrompt, calculateBase, renderOptions, serviceLabel, ESTIMATOR_SERVICES } from '@/lib/pricing';
import { naira } from '@/lib/money';
import { SITE } from '@/content/site';
import { BUTTON } from '@/components/ui';
import { CropMarks } from '@/components/shell/ShellEnhancements';

type Service = 'website' | 'branding' | 'graphics' | 'bundle';

export function SharedEstimator({ compact = false }: { compact?: boolean }) {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [service, setService] = useState<Service | null>(null);
  const [pages, setPages] = useState('6');
  const [complexity, setComplexity] = useState('standard');
  const [timeline, setTimeline] = useState<'normal' | 'rush'>('normal');
  const [prompt, setPrompt] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const s = params.get('service');
    if (s && ['website', 'branding', 'graphics', 'bundle'].includes(s)) setService(s as Service);
    const p = params.get('pages');
    if (p && ['1', '3', '6', '10', '12'].includes(p)) setPages(p);
    const c = params.get('complexity');
    if (c) setComplexity(c);
    const t = params.get('timeline');
    if (t === 'rush' || t === 'normal') setTimeline(t);
    const q = params.get('brief');
    if (q) setPrompt(q);
  }, [params]);

  const steps = [
    { key: 'service', label: 'What do you need?' },
    { key: 'scope', label: 'Tell us the scope.' },
    { key: 'brief', label: 'Describe it in your own words.' },
    { key: 'estimate', label: 'Your job ticket.' },
  ];

  const analysed = useMemo(() => (service ? analysePrompt(prompt || null, service) : null), [service, prompt]);
  const base = useMemo(() => (analysed ? calculateBase(analysed.service, analysed.pages, analysed.complexity, timeline) : 0), [analysed, timeline]);
  const options = useMemo(() => (base ? renderOptions(base, analysed!.service) : []), [base, analysed]);

  const shareUrl = useMemo(() => {
    if (!analysed || !base) return '';
    const q = new URLSearchParams({
      service: analysed.service,
      pages: String(analysed.pages),
      complexity: analysed.complexity,
      timeline,
    });
    if (prompt.trim()) q.set('brief', prompt.trim());
    return `${SITE.url}/estimate?${q.toString()}`;
  }, [analysed, base, timeline, prompt]);

  const whatsappUrl = useMemo(() => {
    if (!analysed || !base) return '';
    const msg = `Hello Trevs Design, I built an estimate: ${serviceLabel(analysed.service)}, ${analysed.pages === 1 ? '1 page' : `${analysed.pages} pages`}, ${analysed.complexity}, ${timeline === 'rush' ? 'rush' : 'normal'} delivery. Planning estimate: ${naira(base)}.`;
    return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }, [analysed, base, timeline]);

  const contactUrl = (price: number, label: string) =>
    `/contact?service=${encodeURIComponent(analysed?.service ?? 'website')}&option=${encodeURIComponent(label)}&estimate=${price}`;

  const stepLabels = ['Service', 'Scope', 'Brief', 'Ticket'];

  return (
    <div className="gallery-grid" style={{ alignItems: 'start' }}>
      <div style={{ gridColumn: 'span 7' }}>
        <p className="eyebrow">Job ticket / {stepLabels[step]} {step + 1} of 4</p>
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-4)' }}>
          {stepLabels.map((label, i) => (
            <button key={label} type="button" onClick={() => setStep(i)} className="work-filter" aria-pressed={step === i} disabled={i > 0 && !service}>
              {label}
            </button>
          ))}
        </div>

        {step === 0 && (
          <div>
            <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>{steps[0].label}</h2>
            <p className="lede">No price is shown until you choose a service.</p>
            <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
              {ESTIMATOR_SERVICES.map((s) => (
                <BUTTON key={s.value} variant={service === s.value ? 'primary' : 'ghost'} onClick={() => setService(s.value)}>
                  {s.label}
                </BUTTON>
              ))}
            </div>
            <div className="cta-row">
              <BUTTON variant="primary" disabled={!service} onClick={() => setStep(1)}>Next →</BUTTON>
            </div>
          </div>
        )}

        {step === 1 && service && (
          <div>
            <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>{steps[1].label}</h2>
            <div className="estimator-step">
              <label className="field-label" htmlFor="est-pages">Number of pages</label>
              <select className="input" id="est-pages" value={pages} onChange={(e) => setPages(e.target.value)}>
                <option value="1">1 page</option>
                <option value="3">2–3 pages</option>
                <option value="6">4–6 pages</option>
                <option value="10">7–10 pages</option>
                <option value="12">11+ pages</option>
              </select>
            </div>
            <div className="estimator-step">
              <label className="field-label" htmlFor="est-complexity">Project complexity</label>
              <select className="input" id="est-complexity" value={complexity} onChange={(e) => setComplexity(e.target.value)}>
                {[
                  { value: 'simple', label: 'Simple / content-led' },
                  { value: 'standard', label: 'Standard / conversion-led' },
                  { value: 'advanced', label: 'Advanced / integrations' },
                  { value: 'ecommerce', label: 'E-commerce / custom system' },
                ].map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
            <div className="estimator-step">
              <label className="field-label" htmlFor="est-timeline">Timeline</label>
              <select className="input" id="est-timeline" value={timeline} onChange={(e) => setTimeline(e.target.value as 'normal' | 'rush')}>
                <option value="normal">Normal delivery</option>
                <option value="rush">Rush delivery</option>
              </select>
            </div>
            <div className="cta-row">
              <BUTTON variant="ghost" onClick={() => setStep(0)}>← Back</BUTTON>
              <BUTTON variant="primary" onClick={() => setStep(2)}>Next →</BUTTON>
            </div>
          </div>
        )}

        {step === 2 && service && (
          <div>
            <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>{steps[2].label}</h2>
            <p className="lede">Mention pages, booking, payments, a dashboard, brand work or motion. Optional — leave blank for the scope above.</p>
            <div className="estimator-step">
              <label className="field-label" htmlFor="est-brief">Project brief</label>
              <textarea className="input" id="est-brief" rows={6} value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Example: I need a modern 6-page website for my fashion brand with booking and payments." />
            </div>
            <div className="cta-row">
              <BUTTON variant="ghost" onClick={() => setStep(1)}>← Back</BUTTON>
              <BUTTON variant="primary" onClick={() => setStep(3)}>See estimate →</BUTTON>
            </div>
          </div>
        )}

        {step === 3 && service && analysed && base > 0 && (
          <div>
            <h2 className="display" style={{ fontSize: 'var(--type-2xl)' }}>{steps[3].label}</h2>
            <p className="small muted" style={{ marginBottom: 'var(--space-4)' }}>This is a planning estimate, not a contract. Final scope and timelines are confirmed after a short discovery call. Website projects never fall below ₦85,000.</p>
            <div className="option-cards">
              {options.map((opt) => (
                <div key={opt.key} className={`option-card${opt.recommended ? ' option-card--recommended' : ''}`}>
                  <span className="eyebrow" style={{ marginBottom: 0 }}>{opt.label}</span>
                  <span className="price" style={{ fontSize: 'var(--type-xl)' }}>{naira(opt.price ?? 0)}</span>
                  <p className="small muted" style={{ margin: 0 }}>{opt.note}</p>
                  <ul className="check-list small" style={{ margin: 0 }}>
                    {opt.benefits.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                  <Link href={contactUrl(opt.price ?? base, opt.label)} className="button button--primary" style={{ marginTop: 'auto' }}>
                    Choose {opt.label}
                  </Link>
                </div>
              ))}
            </div>
            <div className="cta-row" style={{ marginTop: 'var(--space-4)' }}>
              <BUTTON variant="ghost" onClick={() => setStep(2)}>← Back</BUTTON>
              <button type="button" className="text-link" onClick={async () => {
                try { await navigator.clipboard.writeText(shareUrl); setCopied(true); } catch { setCopied(false); }
              }}>{copied ? 'Link copied' : 'Copy estimate link'}</button>
              <a className="text-link" href={whatsappUrl} target="_blank" rel="noopener">Send on WhatsApp</a>
            </div>
          </div>
        )}
      </div>

      <div style={{ gridColumn: 'span 5' }}>
        <div className="ticket crop-frame is-marked" aria-live="polite">
          <CropMarks />
          <p className="eyebrow" style={{ marginTop: 0 }}>Job ticket</p>
          <h3 style={{ marginBottom: 'var(--space-3)' }}>{service ? serviceLabel(analysed?.service ?? service) : 'Not priced yet'}</h3>
          <div className="ticket-line"><span>Service</span><strong>{service ? serviceLabel(analysed?.service ?? service) : '—'}</strong></div>
          <div className="ticket-line"><span>Pages</span><strong>{analysed ? (analysed.pages === 1 ? '1 page' : `${analysed.pages} pages`) : '—'}</strong></div>
          <div className="ticket-line"><span>Complexity</span><strong>{analysed ? analysed.complexity : '—'}</strong></div>
          <div className="ticket-line"><span>Timeline</span><strong>{timeline === 'rush' ? 'Rush delivery' : 'Normal delivery'}</strong></div>
          {analysed?.findings.length ? (
            <div className="ticket-line"><span>Notes</span><strong>{analysed.findings.join(', ')}</strong></div>
          ) : null}
          <div className="ticket-total">
            <span style={{ fontWeight: 700 }}>Planning estimate</span>
            <span className="price">{base ? naira(base) : '—'}</span>
          </div>
          {!compact && <p className="small muted" style={{ marginTop: 'var(--space-3)', marginBottom: 0 }}>Four scoped options appear on the last step. The chosen option fills in your enquiry.</p>}
        </div>
      </div>
    </div>
  );
}
