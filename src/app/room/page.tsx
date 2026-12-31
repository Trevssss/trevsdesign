'use client';

import { useEffect, useState } from 'react';
import { isSupabaseConfigured, createClient } from '@/lib/supabase';
import { BUTTON } from '@/components/ui';

type Project = { id: string; title: string; service: string | null; revision_rounds_included: number; revision_rounds_used: number; status: string };
type Milestone = { id: string; project_id: string; stage: string; status: string; due_date: string | null; notes: string | null };
type Proof = { id: string; project_id: string; milestone_id: string | null; title: string; file_path: string; version: number; status: string };
type Comment = { id: string; proof_id: string; author_email: string; pin_x: number; pin_y: number; body: string; resolved: boolean };

export default function ClientRoomPage() {
  const configured = isSupabaseConfigured();
  const [email, setEmail] = useState('');
  const [sentLink, setSentLink] = useState(false);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [proofs, setProofs] = useState<Proof[]>([]);
  const [signedUrls, setSignedUrls] = useState<Record<string, string>>({});
  const [comments, setComments] = useState<Comment[]>([]);
  const [activeProof, setActiveProof] = useState<string | null>(null);
  const [pin, setPin] = useState<{ x: number; y: number } | null>(null);
  const [commentBody, setCommentBody] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const loadData = async (sb: ReturnType<typeof createClient>, projectId: string) => {
    const [m, p] = await Promise.all([
      sb.from('milestones').select('*').eq('project_id', projectId).order('position'),
      sb.from('proofs').select('*').eq('project_id', projectId).order('version'),
    ]);
    setMilestones((m.data as Milestone[]) ?? []);
    setProofs((p.data as Proof[]) ?? []);
    // The proofs bucket is private: issue short-lived signed URLs for the signed-in client.
    const paths = ((p.data as Proof[]) ?? []).map((x) => x.file_path).filter(Boolean);
    if (paths.length) {
      const signed = await sb.storage.from('proofs').createSignedUrls(paths, 3600);
      const map: Record<string, string> = {};
      for (const item of signed.data ?? []) {
        if (item.path && item.signedUrl) map[item.path] = item.signedUrl;
      }
      setSignedUrls(map);
    } else {
      setSignedUrls({});
    }
    if (p.data && p.data.length) {
      const c = await sb.from('comments').select('*').in('proof_id', p.data.map((x) => x.id));
      setComments((c.data as Comment[]) ?? []);
      setActiveProof((prev) => prev ?? p.data[0].id);
    }
  };

  useEffect(() => {
    if (!configured) return;
    const sb = createClient();
    sb.auth.getUser().then(async ({ data }) => {
      const user = data.user;
      if (!user) return;
      setSignedInEmail(user.email ?? null);
      setLoading(true);
      const r = await sb.from('projects').select('*').order('created_at');
      const list = (r.data as Project[]) ?? [];
      setProjects(list);
      if (list.length) {
        setSelected(list[0].id);
        await loadData(sb, list[0].id);
      }
      setLoading(false);
    });
  }, [configured]);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) return;
    setMsg('');
    const sb = createClient();
    const { error } = await sb.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/room` },
    });
    if (error) setMsg(error.message);
    else setSentLink(true);
  };

  const pickProject = async (id: string) => {
    setSelected(id);
    setActiveProof(null);
    if (configured) await loadData(createClient(), id);
  };

  const setProofStatus = async (status: 'approved' | 'changes-requested') => {
    if (!configured || !activeProof) return;
    setMsg('');
    const sb = createClient();
    const { error } = await sb.from('proofs').update({ status }).eq('id', activeProof);
    if (error) { setMsg(error.message); return; }
    if (status === 'changes-requested' && selected) {
      const project = projects.find((p) => p.id === selected);
      if (project) {
        await sb.from('projects').update({ revision_rounds_used: project.revision_rounds_used + 1 }).eq('id', selected);
      }
    }
    setMsg(status === 'approved' ? 'Approved.' : 'Changes requested. One revision round recorded.');
    if (selected) await loadData(sb, selected);
  };

  const addComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured || !activeProof || !pin || !commentBody.trim()) return;
    setMsg('');
    const sb = createClient();
    const { error } = await sb.from('comments').insert({
      proof_id: activeProof,
      author_email: signedInEmail,
      pin_x: pin.x,
      pin_y: pin.y,
      body: commentBody.trim(),
    });
    if (error) { setMsg(error.message); return; }
    setCommentBody('');
    setPin(null);
    if (selected) await loadData(sb, selected);
  };

  const proofUrl = (path: string) => signedUrls[path] ?? '';

  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">Client project room</p>
          <h1 className="display">Your proofs, milestones and sign-off.</h1>
          <p className="lede">Sign in with the email address tied to your project. You only see your own project.</p>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {!configured ? (
            <div className="panel" style={{ maxWidth: '680px' }}>
              <p className="eyebrow">Not connected yet</p>
              <h2>Project room needs Supabase.</h2>
              <p className="muted">Once Supabase is configured with the schema in <code>supabase/schema.sql</code>, clients sign in here by email to review milestones, pin comments on proofs, approve or request changes. No account has been created yet.</p>
            </div>
          ) : !signedInEmail ? (
            <div className="panel" style={{ maxWidth: '520px' }}>
              <p className="eyebrow">Email sign-in</p>
              {sentLink ? (
                <p role="status">Sign-in link sent. Check your email and open the link on this device.</p>
              ) : (
                <form onSubmit={signIn}>
                  <div className="field">
                    <label className="field-label" htmlFor="room-email">Email address</label>
                    <input className="input" id="room-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <BUTTON variant="primary" type="submit">Send sign-in link</BUTTON>
                </form>
              )}
              {msg && <p className="field-error" role="alert">{msg}</p>}
            </div>
          ) : (
            <>
              <p className="small muted" style={{ marginBottom: 'var(--space-4)' }}>Signed in as {signedInEmail}</p>
              {loading ? <p>Loading your project…</p> : projects.length === 0 ? (
                <p className="muted">No project is linked to this email yet.</p>
              ) : (
                <div className="gallery-grid">
                  <div style={{ gridColumn: 'span 4' }}>
                    <p className="eyebrow">Projects</p>
                    {projects.map((p) => (
                      <button key={p.id} type="button" className="work-filter" aria-pressed={selected === p.id} onClick={() => pickProject(p.id)} style={{ display: 'block', width: '100%', textAlign: 'left', paddingBlock: 'var(--space-2)' }}>
                        {p.title}
                      </button>
                    ))}
                    {selected && (() => {
                      const p = projects.find((x) => x.id === selected)!;
                      return (
                        <div className="panel" style={{ marginTop: 'var(--space-4)' }}>
                          <p className="eyebrow">Revision rounds used</p>
                          <p className="price">{p.revision_rounds_used} / {p.revision_rounds_included}</p>
                        </div>
                      );
                    })()}
                  </div>
                  <div style={{ gridColumn: 'span 8' }}>
                    <p className="eyebrow">Milestones / Discover to Deliver</p>
                    <div className="process-ruler" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                      {(['Discover', 'Define', 'Design', 'Deliver'] as const).map((stage) => {
                        const m = milestones.find((x) => x.stage === stage);
                        return (
                          <div key={stage} className="process-stamp" data-stamp={m?.status ?? 'pending'}>
                            <h3 style={{ fontSize: 'var(--type-lg)', marginTop: 'var(--space-3)' }}>{stage}</h3>
                            <p className="small muted">{m?.due_date ?? 'Date agreed in proposal'}</p>
                          </div>
                        );
                      })}
                    </div>

                    <div style={{ marginTop: 'var(--space-5)' }}>
                      <p className="eyebrow">File proofs</p>
                      {proofs.length === 0 ? <p className="muted">No proof has been uploaded yet.</p> : (
                        <>
                          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-3)' }}>
                            {proofs.map((pr) => (
                              <button key={pr.id} type="button" className="work-filter" aria-pressed={activeProof === pr.id} onClick={() => setActiveProof(pr.id)}>
                                v{pr.version} · {pr.title} ({pr.status})
                              </button>
                            ))}
                          </div>
                          {activeProof && (() => {
                            const pr = proofs.find((x) => x.id === activeProof)!;
                            return (
                              <div className="panel">
                                <div style={{ position: 'relative', cursor: 'crosshair', border: '1px solid var(--color-border)' }} onClick={(e) => {
                                  const r = e.currentTarget.getBoundingClientRect();
                                  setPin({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
                                }}>
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img src={proofUrl(pr.file_path)} alt={pr.title} style={{ width: '100%', display: 'block' }} />
                                  {comments.filter((c) => c.proof_id === pr.id).map((c, i) => (
                                    <span key={c.id} title={c.body} style={{ position: 'absolute', left: `${c.pin_x * 100}%`, top: `${c.pin_y * 100}%`, transform: 'translate(-50%,-50%)', width: 22, height: 22, background: 'var(--press-red)', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700 }}>{i + 1}</span>
                                  ))}
                                  {pin && <span style={{ position: 'absolute', left: `${pin.x * 100}%`, top: `${pin.y * 100}%`, transform: 'translate(-50%,-50%)', width: 22, height: 22, border: '2px solid var(--proof-blue)', borderRadius: '50%' }} />}
                                </div>
                                <p className="small muted" style={{ marginTop: 'var(--space-2)' }}>Click on the proof to drop a pinned comment.</p>
                                <form onSubmit={addComment} style={{ display: 'flex', gap: 'var(--space-2)', marginBlock: 'var(--space-3)' }}>
                                  <input className="input" value={commentBody} onChange={(e) => setCommentBody(e.target.value)} placeholder={pin ? 'Write your comment for this pin…' : 'Click the proof to place a pin first'} disabled={!pin} required />
                                  <BUTTON variant="primary" type="submit" disabled={!pin}>Pin</BUTTON>
                                </form>
                                <ul className="check-list small" style={{ marginBottom: 'var(--space-4)' }}>
                                  {comments.filter((c) => c.proof_id === pr.id).map((c) => <li key={c.id}>{c.body}</li>)}
                                </ul>
                                <div className="cta-row">
                                  <BUTTON variant="primary" onClick={() => setProofStatus('approved')}>Approve</BUTTON>
                                  <BUTTON variant="ghost" onClick={() => setProofStatus('changes-requested')}>Request changes</BUTTON>
                                </div>
                              </div>
                            );
                          })()}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
              {msg && <p className="field-error" role="status" style={{ marginTop: 'var(--space-4)' }}>{msg}</p>}
            </>
          )}
        </div>
      </section>
    </>
  );
}
