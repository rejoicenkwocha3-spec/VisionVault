'use client';
import { useState } from 'react';
import { useSigned } from '@/lib/useSigned';
type R = { id: string; filename: string; storage_path: string; tags: string[]; caption: string | null };
export default function Agent() {
  const [q, setQ] = useState(''); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const [res, setRes] = useState<{ filter: Record<string, unknown>; results: R[] } | null>(null);
  const urls = useSigned((res?.results ?? []).map((r) => r.storage_path));
  async function ask(e: React.FormEvent) { e.preventDefault(); setBusy(true); setErr(''); setRes(null); const r = await fetch('/api/ai/agent', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: q }) }); const j = await r.json(); if (!r.ok) setErr(j.error ?? 'Failed'); else setRes(j); setBusy(false); }
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div><h1 className="text-4xl">Data agent</h1><p className="mt-2 text-muted">Ask for the data you need in plain language. The agent produces a structured filter, shows it to you, then runs it against your assets. Team and Enterprise plans · 1 credit per question.</p></div>
      <form onSubmit={ask} className="card flex flex-col gap-3 p-5 sm:flex-row"><input value={q} onChange={(e) => setQ(e.target.value)} required minLength={3} placeholder="e.g. wide images showing cars at night" className="input" /><button className="btn-lime" disabled={busy}>{busy ? 'Thinking…' : 'Ask'}</button></form>
      {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{err}</p>}
      {res && <><div className="card p-5"><p className="font-mono text-xs uppercase tracking-widest text-muted">Generated filter</p><p className="mt-2">{String(res.filter.explanation ?? '')}</p><pre className="mt-3 overflow-auto rounded-lg bg-surface p-3 text-xs">{JSON.stringify(res.filter, null, 2)}</pre></div>
        <p className="text-sm text-muted">{res.results.length} matching assets</p>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">{res.results.map((a) => <div key={a.id} className="card overflow-hidden"><div className="aspect-square bg-surface">{urls[a.storage_path] && /* eslint-disable-next-line @next/next/no-img-element */ <img src={urls[a.storage_path]} alt={a.filename} className="h-full w-full object-cover" />}</div><p className="truncate p-2 text-xs">{a.filename}</p></div>)}</div></>}
    </div>
  );
}
