'use client';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
type DS = { id: string; name: string; description: string | null; created_at: string };
export default function Datasets() {
  const sb = supabaseBrowser(); const [list, setList] = useState<DS[]>([]); const [counts, setCounts] = useState<Record<string, number>>({});
  const [name, setName] = useState(''); const [desc, setDesc] = useState(''); const [err, setErr] = useState(''); const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    const { data, error } = await sb.from('datasets').select('*').order('created_at', { ascending: false });
    if (error) setErr(error.message); setList(data ?? []);
    const { data: a } = await sb.from('assets').select('dataset_id'); const c: Record<string, number> = {}; a?.forEach((r) => { c[r.dataset_id] = (c[r.dataset_id] ?? 0) + 1; }); setCounts(c); setLoading(false);
  }, [sb]);
  useEffect(() => { load(); }, [load]);
  async function create(e: React.FormEvent) {
    e.preventDefault(); setErr(''); const { data: { user } } = await sb.auth.getUser(); if (!user) return;
    const { error } = await sb.from('datasets').insert({ name: name.trim(), description: desc.trim() || null, user_id: user.id });
    if (error) return setErr(error.message); setName(''); setDesc(''); load();
  }
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div><h1 className="text-4xl">Datasets</h1><p className="mt-2 text-muted">Collections of images you upload, tag and label.</p></div>
      <form onSubmit={create} className="card grid gap-3 p-5 sm:grid-cols-[1fr_1.5fr_auto]"><input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Dataset name" className="input" maxLength={80} /><input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description (optional)" className="input" maxLength={300} /><button className="btn-lime">Create dataset</button></form>
      {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{err}</p>}
      {loading ? <p className="text-muted">Loading…</p> : list.length === 0 ? <p className="card p-10 text-center text-muted">No datasets yet — create your first one above.</p> :
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((d) => <Link key={d.id} href={`/app/datasets/${d.id}`} className="card p-6 transition hover:shadow-md"><h2 className="text-2xl font-normal tracking-tight">{d.name}</h2><p className="mt-2 line-clamp-2 min-h-[3rem] text-muted">{d.description}</p><p className="mt-4 font-mono text-xs text-muted">{counts[d.id] ?? 0} assets</p></Link>)}</div>}
    </div>
  );
}
