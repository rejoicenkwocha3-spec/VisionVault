'use client';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
type P = { id: string; name: string; ontology: { name: string; color: string }[]; dataset_id: string | null };
const COLORS = ['#A6E40E', '#7C3AED', '#F97316', '#0EA5E9', '#EF4444', '#14B8A6', '#EAB308', '#EC4899'];
export default function Projects() {
  const sb = supabaseBrowser(); const [projects, setProjects] = useState<P[]>([]); const [datasets, setDatasets] = useState<{ id: string; name: string }[]>([]);
  const [name, setName] = useState(''); const [ds, setDs] = useState(''); const [labels, setLabels] = useState('car, pedestrian, cyclist'); const [err, setErr] = useState('');
  const [prog, setProg] = useState<Record<string, [number, number]>>({});
  const load = useCallback(async () => {
    const [{ data: p }, { data: d }, { data: t }] = await Promise.all([sb.from('projects').select('*').order('created_at', { ascending: false }), sb.from('datasets').select('id,name'), sb.from('tasks').select('project_id,status')]);
    setProjects((p as P[]) ?? []); setDatasets(d ?? []); const m: Record<string, [number, number]> = {};
    t?.forEach((r) => { const c = m[r.project_id] ?? [0, 0]; c[1]++; if (r.status === 'done') c[0]++; m[r.project_id] = c; }); setProg(m);
  }, [sb]);
  useEffect(() => { load(); }, [load]);
  async function create(e: React.FormEvent) {
    e.preventDefault(); setErr('');
    const names = Array.from(new Set(labels.split(',').map((s) => s.trim()).filter(Boolean))).slice(0, 30); if (!names.length) return setErr('Add at least one class to the ontology.');
    const { data: { user } } = await sb.auth.getUser(); if (!user) return;
    const ontology = names.map((n, i) => ({ name: n, color: COLORS[i % COLORS.length] }));
    const { data: proj, error } = await sb.from('projects').insert({ user_id: user.id, name: name.trim(), dataset_id: ds || null, ontology }).select().single(); if (error) return setErr(error.message);
    if (ds) { const { data: assets } = await sb.from('assets').select('id').eq('dataset_id', ds); if (assets?.length) await sb.from('tasks').insert(assets.map((a) => ({ user_id: user.id, project_id: proj.id, asset_id: a.id }))); }
    setName(''); load();
  }
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div><h1 className="text-4xl">Projects</h1><p className="mt-2 text-muted">Define an ontology, generate tasks from a dataset and label them.</p></div>
      <form onSubmit={create} className="card grid gap-3 p-5 lg:grid-cols-[1fr_1fr_1.4fr_auto]"><input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Project name" className="input" maxLength={80} />
        <select value={ds} onChange={(e) => setDs(e.target.value)} className="input"><option value="">No dataset (empty)</option>{datasets.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select>
        <input value={labels} onChange={(e) => setLabels(e.target.value)} placeholder="Classes, comma separated" className="input" /><button className="btn-lime">Create project</button></form>
      {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{err}</p>}
      {projects.length === 0 ? <p className="card p-10 text-center text-muted">No projects yet.</p> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{projects.map((p) => { const [d, t] = prog[p.id] ?? [0, 0]; return (
        <Link key={p.id} href={`/app/projects/${p.id}`} className="card p-6 transition hover:shadow-md"><h2 className="text-2xl font-normal tracking-tight">{p.name}</h2>
          <div className="mt-3 flex flex-wrap gap-1.5">{p.ontology.slice(0, 5).map((o) => <span key={o.name} className="flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-xs"><i className="h-2 w-2 rounded-full" style={{ background: o.color }} />{o.name}</span>)}</div>
          <div className="mt-5 h-1.5 rounded bg-black/10"><div className="h-full rounded bg-lime" style={{ width: t ? `${(d / t) * 100}%` : 0 }} /></div><p className="mt-2 font-mono text-xs text-muted">{d}/{t} tasks done</p></Link>); })}</div>}
    </div>
  );
}
