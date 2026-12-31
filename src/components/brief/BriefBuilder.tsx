'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { SITE } from '@/content/site';
import { BUTTON } from '@/components/ui';

const DRAFT_KEY = 'trevs-brief-draft';
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED = ['.pdf', '.doc', '.docx', '.png', '.jpg', '.jpeg'];

type Draft = {
  name: string;
  email: string;
  whatsapp: string;
  service: string;
  budget: string;
  deadline: string;
  message: string;
  consent: boolean;
  step: number;
};

const EMPTY: Draft = {
  name: '', email: '', whatsapp: '', service: '', budget: '', deadline: '', message: '', consent: false, step: 0,
};

const ACCESS_KEY = 'e0411708a13f41918704dbf9a4bbf323';
const REQUIRED: [keyof Draft, number, string][] = [
  ['name', 0, 'your name'], ['email', 0, 'your email address'], ['whatsapp', 0, 'your WhatsApp number'],
  ['service', 1, 'the service'], ['budget', 1, 'your budget'], ['message', 2, 'what you are building'],
];
const STEPS = ['Contact', 'Scope', 'Details', 'Review'];

function BriefForm() {
  const params = useSearchParams();
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const [restored, setRestored] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) { setDraft({ ...EMPTY, ...JSON.parse(raw) }); setRestored(true); }
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    const svc = params.get('service');
    const pkg = params.get('package');
    const est = params.get('estimate');
    const opt = params.get('option');
    const biz = params.get('name')?.trim().slice(0, 60);
    if (!svc && !pkg && !est && !opt && !biz) return;
    const map: Record<string, string> = {
      website: 'Website design', web: 'Website design', branding: 'Logo and brand identity', brand: 'Logo and brand identity',
      graphics: 'Flier / poster / social media', campaign: 'Flier / poster / social media', bundle: 'Website + brand bundle', care: 'Website care',
    };
    const bits = [pkg ? `Package: ${pkg}` : '', opt ? `Option: ${opt}` : '', params.get('scope') ? `Scope: ${params.get('scope')!.slice(0, 600)}` : '', est ? `Estimate: ₦${Number(est).toLocaleString('en-NG')}` : ''].filter(Boolean);
    setDraft((prev) => ({
      ...prev,
      service: svc ? (map[svc] ?? svc) : prev.service,
      message:
        prev.message ||
        (biz
          ? `Business name: ${biz}\n\nProject details:\n`
          : bits.length
            ? `I would like to continue with this configuration.\n${bits.join('\n')}\n\nProject details:\n`
            : ''),
    }));
  }, [params]);

  // Skip the untouched blank form, so opening the page never overwrites a saved draft.
  useEffect(() => {
    if (draft === EMPTY) return;
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(draft)); } catch { /* ignore */ }
  }, [draft]);

  const set = (key: keyof Draft, value: string | boolean | number) => setDraft((d) => ({ ...d, [key]: value }));

  const step = Math.min(3, Math.max(0, draft.step));

  const onFile = (f: File | null) => {
    setFileError('');
    if (!f) { setFile(null); return; }
    const lower = f.name.toLowerCase();
    if (!ALLOWED.some((ext) => lower.endsWith(ext))) {
      setFileError('Accepted: PDF, Word and image files (PDF, DOC, DOCX, PNG, JPG, JPEG).');
      setFile(null);
      return;
    }
    if (f.size > MAX_FILE_BYTES) {
      setFileError('Keep files under 10 MB.');
      setFile(null);
      return;
    }
    setFile(f);
  };

  /** Only the current step is on screen, so the browser can check it before moving on. */
  const goTo = (next: number) => {
    if (next > step && !formRef.current?.reportValidity()) return;
    setError('');
    set('step', next);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    if (step < 3) { goTo(step + 1); return; }
    // A restored draft can open on the last step with earlier answers missing.
    const gap = REQUIRED.find(([key]) => !String(draft[key]).trim());
    if (gap) {
      set('step', gap[1]);
      setError(`Please fill in ${gap[2]} before sending.`);
      return;
    }
    setSending(true);
    setStatus('idle');
    setError('');
    try {
      // Send the saved answers, not the visible inputs: earlier steps are no longer in the page.
      const fd = new FormData();
      fd.set('access_key', ACCESS_KEY);
      fd.set('subject', 'New Trevs Design project enquiry');
      fd.set('from_name', 'TREVS DESIGN Website');
      for (const key of ['name', 'email', 'whatsapp', 'service', 'budget', 'deadline', 'message'] as const) fd.set(key, draft[key].trim());
      fd.set('consent', 'yes');
      if (file) fd.set('attachment', file);
      const res = await fetch('https://splitforms.com/api/submit', {
        method: 'POST',
        body: fd,
        headers: { Accept: 'application/json' },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.message || 'Submission failed. Please try again or use WhatsApp.');
      setStatus('sent');
      setDraft(EMPTY);
      setFile(null);
      try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
    } catch (err: any) {
      setStatus('error');
      setError(err?.message || 'Could not send. Please try again or use WhatsApp.');
    } finally {
      setSending(false);
    }
  };

  return (
    <form ref={formRef} className="form-grid" onSubmit={submit}>
      <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', marginBottom: 'var(--space-3)' }}>
        {STEPS.map((label, i) => (
          <button key={label} type="button" className="work-filter" aria-pressed={step === i} onClick={() => goTo(i > step ? step + 1 : i)}>
            {i + 1}. {label}
          </button>
        ))}
      </div>
      {restored && <p className="small muted" style={{ marginBottom: 'var(--space-3)' }}>We kept your draft on this device. Finish when you are ready.</p>}

      {step === 0 && (
        <>
          <div className="field">
            <label className="field-label" htmlFor="name">Your name</label>
            <input className="input" id="name" name="name" autoComplete="name" required value={draft.name} onChange={(e) => set('name', e.target.value)} />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="email">Email address</label>
            <input className="input" id="email" name="email" type="email" autoComplete="email" required value={draft.email} onChange={(e) => set('email', e.target.value)} />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="whatsapp">WhatsApp number</label>
            <input className="input" id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" placeholder="+234..." required value={draft.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} />
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <div className="field">
            <label className="field-label" htmlFor="service">Service</label>
            <select className="input" id="service" name="service" required value={draft.service} onChange={(e) => set('service', e.target.value)}>
              <option value="">Choose a service</option>
              <option>Website design</option>
              <option>Logo and brand identity</option>
              <option>Flier / poster / social media</option>
              <option>Website + brand bundle</option>
              <option>Website care</option>
              <option>Not sure yet</option>
            </select>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="budget">Approximate budget</label>
            <select className="input" id="budget" name="budget" required value={draft.budget} onChange={(e) => set('budget', e.target.value)}>
              <option value="">Choose a range</option>
              <option>₦25,000 – ₦150,000</option>
              <option>₦150,000 – ₦450,000</option>
              <option>₦450,000 – ₦1,000,000</option>
              <option>₦1,000,000+</option>
              <option>USD / International</option>
            </select>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="deadline">Ideal deadline</label>
            <input className="input" id="deadline" name="deadline" type="date" value={draft.deadline} onChange={(e) => set('deadline', e.target.value)} />
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div className="field">
            <label className="field-label" htmlFor="message">What are you building?</label>
            <textarea className="input" id="message" name="message" required rows={6} value={draft.message} onChange={(e) => set('message', e.target.value)} placeholder="Tell us the problem, audience, desired outcome and any useful context." />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="brief">Attach a brief (optional)</label>
            <input className="input" id="brief" name="attachment" type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
            <p className="field-hint">Accepted: PDF, Word and image files. Keep files under 10 MB.</p>
            {fileError && <p className="field-error" role="alert">{fileError}</p>}
            {file && <p className="small muted">Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(1)} MB)</p>}
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <div className="panel">
            <p className="eyebrow">Check before sending</p>
            <div className="ticket-line"><span>Name</span><strong>{draft.name || '—'}</strong></div>
            <div className="ticket-line"><span>Email</span><strong>{draft.email || '—'}</strong></div>
            <div className="ticket-line"><span>WhatsApp</span><strong>{draft.whatsapp || '—'}</strong></div>
            <div className="ticket-line"><span>Service</span><strong>{draft.service || '—'}</strong></div>
            <div className="ticket-line"><span>Budget</span><strong>{draft.budget || '—'}</strong></div>
            <div className="ticket-line"><span>Deadline</span><strong>{draft.deadline || '—'}</strong></div>
            <div className="ticket-line"><span>Brief</span><strong>{file ? file.name : 'No attachment'}</strong></div>
          </div>
          <label className="small" style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            <input type="checkbox" name="consent" required checked={draft.consent} onChange={(e) => set('consent', e.target.checked)} style={{ marginTop: '4px' }} />
            <span>I agree to the <a className="text-link" href="/privacy">privacy policy</a>.</span>
          </label>
        </>
      )}

      <div className="cta-row" style={{ marginTop: 'var(--space-4)' }}>
        {step > 0 && <BUTTON variant="ghost" onClick={() => goTo(step - 1)}>← Back</BUTTON>}
        {step < 3 && <BUTTON variant="primary" onClick={() => goTo(step + 1)}>Next →</BUTTON>}
        {step === 3 && <BUTTON variant="primary" type="submit" disabled={sending} loading={sending}>{sending ? 'Sending…' : 'Send project details →'}</BUTTON>}
        <a className="text-link" href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent('Hello Trevs Design, I would like to discuss a project.')}`} target="_blank" rel="noopener">Or message on WhatsApp</a>
      </div>

      {error && <p className="field-error" role="alert" style={{ marginTop: 'var(--space-3)' }}>{error}</p>}
      {status === 'sent' && (
        <div className="panel" style={{ marginTop: 'var(--space-4)' }} role="status" aria-live="polite">
          <p className="eyebrow">Sent</p>
          <p style={{ margin: 0 }}>Your enquiry was sent. We reply with scope, fit and timing within one working day.</p>
        </div>
      )}
      <p className="small muted">Your details are submitted securely through SplitForms and only used to reply to your enquiry.</p>
    </form>
  );
}

export function BriefBuilder() {
  return (
    <Suspense fallback={<p className="small muted">Loading brief builder…</p>}>
      <BriefForm />
    </Suspense>
  );
}
