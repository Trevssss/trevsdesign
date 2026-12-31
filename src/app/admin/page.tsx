'use client';

import { useEffect, useState } from 'react';
import { PACKAGES } from '@/content/packages';
import { packagePriceText } from '@/lib/money';
import { isSupabaseConfigured, createClient } from '@/lib/supabase';
import { PRIVACY_POLICY, TERMS_OF_SERVICE } from '@/content/legal';
import { BUTTON } from '@/components/ui';

type Tab = 'prices' | 'enquiries' | 'projects' | 'uploads' | 'portfolio' | 'legal';

export default function AdminPage() {
  const configured = isSupabaseConfigured();
  const [tab, setTab] = useState<Tab>('prices');
  const [prices, setPrices] = useState<Record<string, number>>({});
  const [msg, setMsg] = useState('');
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rows, setRows] = useState<Record<string, any[]>>({});
  const [uploadProject, setUploadProject] = useState('');
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('trevs-pricing');
      if (stored) setPrices(JSON.parse(stored));
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    if (!configured) return;
    const sb = createClient();
    sb.auth.getUser().then(({ data }) => setAdminEmail(data.user?.email ?? null));
  }, [configured]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) return;
    setMsg('');
    const sb = createClient();
    const { error } = await sb.auth.signInWithPassword({ email: loginEmail, password: loginPassword });
    if (error) setMsg(error.message);
    else {
      const { data } = await sb.auth.getUser();
      setAdminEmail(data.user?.email ?? null);
    }
  };

  const loadTable = async (table: string) => {
    if (!configured || !adminEmail) return;
    const sb = createClient();
    const { data, error } = await sb.from(table).select('*').order('created_at', { ascending: false }).limit(50);
    if (error) setMsg(`${table}: ${error.message}`);
    else setRows((r) => ({ ...r, [table]: data ?? [] }));
  };

  const savePrices = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    try {
      localStorage.setItem('trevs-pricing', JSON.stringify({ __locked: false, ...prices }));
      if (configured && adminEmail) {
        const sb = createClient();
        const payload = Object.entries(prices).map(([slug, price_min]) => ({ slug, price_min }));
        const { error } = await sb.from('packages').upsert(payload);
        if (error) throw new Error(error.message);
        setMsg('Prices saved to Supabase.');
      } else {
        setMsg('Prices saved locally. Connect Supabase to persist to the packages table.');
      }
    } catch (err: any) {
      setMsg('Save failed: ' + (err?.message ?? String(err)));
    }
  };

  const uploadProof = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured || !adminEmail || !uploadFile || !uploadProject || !uploadTitle) return;
    setMsg('');
    const path = `${uploadProject}/${Date.now()}-${uploadFile.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`;
    const sb = createClient();
    const { error: upErr } = await sb.storage.from('proofs').upload(path, uploadFile);
    if (upErr) { setMsg(upErr.message); return; }
    const { error: dbErr } = await sb.from('proofs').insert({ project_id: uploadProject, title: uploadTitle, file_path: path });
    setMsg(dbErr ? dbErr.message : 'Proof uploaded.');
    if (!dbErr) { setUploadTitle(''); setUploadFile(null); }
  };

  const savePortfolio = async (slug: string, patch: Record<string, unknown>) => {
    if (!configured || !adminEmail) return;
    const sb = createClient();
    const { error } = await sb.from('portfolio_items').upsert({ slug, ...patch });
    setMsg(error ? error.message : `Saved ${slug}.`);
    await loadTable('portfolio_items');
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: 'prices', label: 'Package prices' },
    { key: 'enquiries', label: 'Enquiries' },
    { key: 'projects', label: 'Projects & milestones' },
    { key: 'uploads', label: 'Proof uploads' },
    { key: 'portfolio', label: 'Portfolio editing' },
    { key: 'legal', label: 'Legal review' },
  ];

  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">Studio desk / Trevor only</p>
          <h1 className="display">Admin</h1>
          <p className="lede">Edit prices and projects, see enquiries, upload proofs, confirm payments and review legal drafts.</p>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', marginBottom: 'var(--space-5)' }}>
            {tabs.map((t) => (
              <button key={t.key} type="button" className="work-filter" aria-pressed={tab === t.key} onClick={() => { setTab(t.key); setMsg(''); }}>
                {t.label}
              </button>
            ))}
          </div>

          {msg && <p className="small" role="status" style={{ color: 'var(--press-red)', marginBottom: 'var(--space-4)' }}>{msg}</p>}

          {configured && !adminEmail && tab !== 'prices' && (
            <form className="panel" style={{ maxWidth: '480px' }} onSubmit={login}>
              <p className="eyebrow">Supabase sign-in</p>
              <div className="field">
                <label className="field-label" htmlFor="admin-email">Email</label>
                <input className="input" id="admin-email" type="email" required value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="admin-password">Password</label>
                <input className="input" id="admin-password" type="password" required value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
              </div>
              <BUTTON variant="primary" type="submit">Sign in</BUTTON>
            </form>
          )}

          {tab === 'prices' && (
            <form onSubmit={savePrices}>
              {PACKAGES.filter((p) => !p.unlisted).map((pkg) => (
                <div key={pkg.slug} className="price-row-wrap">
                  <div className="price-row" style={{ gridTemplateColumns: 'minmax(0,1fr) auto auto' }}>
                    <span className="price-name">{pkg.name} <span className="small muted">({pkg.group})</span></span>
                    <span className="price-price">{packagePriceText({ ...pkg, priceMin: prices[pkg.slug] ?? pkg.priceMin })}</span>
                    <input className="input" type="number" min="0" step="1000" style={{ width: 'min(140px, 30vw)' }} aria-label={`${pkg.name} starting price in naira`} value={prices[pkg.slug] ?? pkg.priceMin} onChange={(e) => setPrices({ ...prices, [pkg.slug]: Number(e.target.value) || 0 })} />
                  </div>
                </div>
              ))}
              <div className="cta-row" style={{ marginTop: 'var(--space-4)' }}>
                <BUTTON variant="primary" type="submit">Save pricing</BUTTON>
              </div>
              <p className="small muted" style={{ marginTop: 'var(--space-3)' }}>{configured ? 'Connected to Supabase.' : 'No Supabase connection configured — overrides stay in localStorage.'}</p>
            </form>
          )}

          {tab === 'enquiries' && (
            <div>
              {configured && adminEmail ? (
                <>
                  <BUTTON variant="ghost" onClick={() => loadTable('enquiries')}>Load enquiries</BUTTON>
                  {(rows.enquiries ?? []).map((r) => (
                    <div key={r.id} className="panel" style={{ marginTop: 'var(--space-3)' }}>
                      <strong>{r.name}</strong> · {r.email} · {r.service} · {r.status}
                      <p className="small muted" style={{ marginBottom: 0 }}>{r.message}</p>
                    </div>
                  ))}
                </>
              ) : <p className="muted">Connect Supabase and sign in to see enquiries. Enquiries currently go to SplitForms.</p>}
            </div>
          )}

          {tab === 'projects' && (
            <div>
              {configured && adminEmail ? (
                <>
                  <BUTTON variant="ghost" onClick={() => { loadTable('projects'); loadTable('milestones'); }}>Load projects</BUTTON>
                  {(rows.projects ?? []).map((p) => (
                    <div key={p.id} className="panel" style={{ marginTop: 'var(--space-3)' }}>
                      <strong>{p.title}</strong> · {p.client_email} · revisions {p.revision_rounds_used}/{p.revision_rounds_included} · deposit {p.deposit_confirmed ? 'confirmed' : 'awaiting confirmation'}
                    </div>
                  ))}
                  {(rows.milestones ?? []).map((m) => (
                    <div key={m.id} className="ticket-line"><span>{m.stage}</span><strong>{m.status}</strong></div>
                  ))}
                </>
              ) : <p className="muted">Connect Supabase and sign in to manage projects and milestones.</p>}
            </div>
          )}

          {tab === 'uploads' && (
            <div>
              {configured && adminEmail ? (
                <form className="panel" style={{ maxWidth: '600px' }} onSubmit={uploadProof}>
                  <p className="eyebrow">Upload a file proof</p>
                  <div className="field">
                    <label className="field-label" htmlFor="up-project">Project ID</label>
                    <input className="input" id="up-project" required value={uploadProject} onChange={(e) => setUploadProject(e.target.value)} />
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="up-title">Proof title</label>
                    <input className="input" id="up-title" required value={uploadTitle} onChange={(e) => setUploadTitle(e.target.value)} />
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="up-file">File</label>
                    <input className="input" id="up-file" type="file" required onChange={(e) => setUploadFile(e.target.files?.[0] ?? null)} />
                  </div>
                  <BUTTON variant="primary" type="submit">Upload proof</BUTTON>
                </form>
              ) : <p className="muted">Connect Supabase and sign in to upload proofs to the private proofs bucket.</p>}
            </div>
          )}

          {tab === 'portfolio' && (
            <div>
              {configured && adminEmail ? (
                <>
                  <BUTTON variant="ghost" onClick={() => loadTable('portfolio_items')}>Load portfolio items</BUTTON>
                  {(rows.portfolio_items ?? []).map((item) => (
                    <div key={item.id} className="panel" style={{ marginTop: 'var(--space-3)' }}>
                      <strong>{item.title}</strong> ({item.slug}) · concept: {item.concept ? 'yes' : 'no'} · published: {item.published ? 'yes' : 'no'}
                      <div className="cta-row" style={{ marginTop: 'var(--space-2)' }}>
                        <button type="button" className="text-link" onClick={() => savePortfolio(item.slug, { published: !item.published })}>
                          {item.published ? 'Unpublish' : 'Publish'}
                        </button>
                      </div>
                    </div>
                  ))}
                </>
              ) : <p className="muted">Connect Supabase and sign in to edit portfolio records. Source layers are only shown when real files are supplied.</p>}
            </div>
          )}

          {tab === 'legal' && (
            <div className="panel" style={{ maxWidth: '760px' }}>
              <p className="eyebrow">Draft review flags</p>
              <p><strong>Privacy policy ({PRIVACY_POLICY.lastUpdated}):</strong> {PRIVACY_POLICY.adminWarning}</p>
              <p><strong>Service terms ({TERMS_OF_SERVICE.lastUpdated}):</strong> {TERMS_OF_SERVICE.adminWarning}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
