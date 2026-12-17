'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
type T = { id: string; prompt: string; output_a: string; output_b: string; preference: number | null; ai_verdict: { winner: string; confidence: number; rationale: string } | null };
const LABELS = ['Definite A', 'Lean A', 'No preference', 'Lean B', 'Definite B'];
export default function Evaluate() {
  const sb = supabaseBrowser(); const [tasks, setTasks] = useState<T[]>([]); const [f, setF] = useState({ prompt: '', a: '', b: '' }); const [err, setErr] = useState(''); const [busy, setBusy] = useState<string | null>(null);
  const load = useCallback(async () => { const { data } = await sb.from('eval_tasks').select('*').order('created_at', { ascending: false }); setTasks((data as T[]) ?? []); }, [sb]);
  useEffect(() => { load(); }, [load]);
  async function add(e: React.FormEvent) { e.preventDefault(); setErr(''); const { data: { user } } = await sb.auth.getUser(); if (!user) return; const { error } = await sb.from('eval_tasks').insert({ user_id: user.id, prompt: f.prompt, output_a: f.a, output_b: f.b }); if (error) return setErr(error.message); setF({ prompt: '', a: '', b: '' }); load(); }
  async function pref(t: T, v: number) { await sb.from('eval_tasks').update({ preference: v }).eq('id', t.id); load(); }
  async function judge(t: T) { setBusy(t.id); setErr(''); const r = await fetch('/api/ai/judge', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ taskId: t.id }) }); const j = await r.json(); if (!r.ok) setErr(j.error); setBusy(null); load(); }
  const done = tasks.filter((t) => t.preference !== null); const aWins = done.filter((t) => t.preference! < 0).length; const bWins = done.filter((t) => t.preference! > 0).length;
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div><h1 className="text-4xl">Evaluate</h1><p className="mt-2 text-muted">Pairwise comparison of two model outputs. Record a graded human preference, optionally with an AI judge as a second opinion.</p></div>
      <form onSubmit={add} className="card grid gap-3 p-5"><input required value={f.prompt} onChange={(e) => setF({ ...f, prompt: e.target.value })} placeholder="Prompt given to the models" className="input" />
        <div className="grid gap-3 md:grid-cols-2"><textarea required rows={4} value={f.a} onChange={(e) => setF({ ...f, a: e.target.value })} placeholder="Model A output" className="input" /><textarea required rows={4} value={f.b} onChange={(e) => setF({ ...f, b: e.target.value })} placeholder="Model B output" className="input" /></div><button className="btn-lime justify-self-start">Add comparison</button></form>
      {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{err}</p>}
      {done.length > 0 && <div className="grid grid-cols-3 gap-3 text-center">{[['Model A wins', aWins], ['Ties', done.length - aWins - bWins], ['Model B wins', bWins]].map(([l, n]) => <div key={String(l)} className="card p-4"><p className="text-3xl font-light">{n}</p><p className="text-sm text-muted">{l}</p></div>)}</div>}
      {tasks.map((t) => (
        <div key={t.id} className="card space-y-4 p-5"><p className="text-lg">{t.prompt}</p>
          <div className="grid gap-3 md:grid-cols-2">{[['A', t.output_a], ['B', t.output_b]].map(([k, o]) => <div key={k} className="rounded-xl bg-surface p-4"><span className={`rounded px-2 py-0.5 text-xs ${k === 'A' ? 'bg-violet-600 text-white' : 'bg-black/10'}`}>Model {k}</span><p className="mt-3 whitespace-pre-wrap text-sm">{o}</p></div>)}</div>
          <div className="flex flex-wrap gap-2">{LABELS.map((l, i) => <button key={l} onClick={() => pref(t, i - 2)} className={`rounded-full border px-3 py-1.5 text-sm ${t.preference === i - 2 ? 'border-ink bg-ink text-white' : 'border-line bg-white'}`}>{l}</button>)}</div>
          <div className="flex flex-wrap items-center gap-3"><button onClick={() => judge(t)} disabled={busy === t.id} className="btn-ghost !py-2 text-sm">{busy === t.id ? 'Judging…' : 'Ask AI judge (1 credit)'}</button>{t.ai_verdict && <p className="text-sm"><b>AI: {t.ai_verdict.winner}</b> ({Math.round(t.ai_verdict.confidence * 100)}%) — <span className="text-muted">{t.ai_verdict.rationale}</span></p>}</div>
        </div>))}
    </div>
  );
}
