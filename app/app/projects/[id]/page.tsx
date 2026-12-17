'use client';
import Link from 'next/link';
import { use, useCallback, useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { useSigned } from '@/lib/useSigned';
type Task = { id: string; status: string; annotations: unknown[]; assets: { filename: string; storage_path: string } };
const badge: Record<string, string> = { todo: 'bg-surface', in_review: 'bg-yellow-100', done: 'bg-lime', rejected: 'bg-red-100' };
export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); const sb = supabaseBrowser(); const [name, setName] = useState(''); const [tasks, setTasks] = useState<Task[]>([]); const [filter, setFilter] = useState('all'); const [ontology, setOntology] = useState<{ name: string; color: string }[]>([]);
  const urls = useSigned(tasks.map((t) => t.assets?.storage_path).filter(Boolean));
  const load = useCallback(async () => {
    const { data: p } = await sb.from('projects').select('name, ontology').eq('id', id).maybeSingle(); setName(p?.name ?? 'Project not found'); setOntology(p?.ontology ?? []);
    const { data } = await sb.from('tasks').select('id,status,annotations,assets(filename,storage_path)').eq('project_id', id).order('updated_at', { ascending: false }); setTasks((data as unknown as Task[]) ?? []);
  }, [sb, id]);
  useEffect(() => { load(); }, [load]);
  const counts = tasks.reduce<Record<string, number>>((m, t) => ({ ...m, [t.status]: (m[t.status] ?? 0) + 1 }), {});
  const shown = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);
  const boxes = tasks.reduce((s, t) => s + t.annotations.length, 0);
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Link href="/app/projects" className="text-sm text-muted hover:underline">← Projects</Link>
      <h1 className="text-4xl">{name}</h1>
      <div className="grid gap-3 sm:grid-cols-5">{[['Total', tasks.length], ['Todo', counts.todo ?? 0], ['In review', counts.in_review ?? 0], ['Done', counts.done ?? 0], ['Annotations', boxes]].map(([l, n]) => <div key={String(l)} className="card p-4"><p className="text-sm text-muted">{l}</p><p className="text-3xl font-light">{n}</p></div>)}</div>
      <div className="flex flex-wrap gap-2">{['all', 'todo', 'in_review', 'done', 'rejected'].map((f) => <button key={f} onClick={() => setFilter(f)} className={`rounded-full border px-4 py-1.5 text-sm capitalize ${filter === f ? 'border-ink bg-ink text-white' : 'border-line bg-white'}`}>{f.replace('_', ' ')}</button>)}</div>
      {tasks.length === 0 ? <p className="card p-10 text-center text-muted">This project has no tasks. Create a project from a dataset that contains images.</p> :
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{shown.map((t) => (
          <Link key={t.id} href={`/app/projects/${id}/annotate/${t.id}`} className="card overflow-hidden transition hover:shadow-md"><div className="aspect-[4/3] bg-surface">{urls[t.assets?.storage_path] && /* eslint-disable-next-line @next/next/no-img-element */ <img src={urls[t.assets.storage_path]} alt={t.assets.filename} className="h-full w-full object-cover" />}</div>
            <div className="flex items-center justify-between p-3 text-sm"><span className="truncate">{t.assets?.filename}</span><span className={`rounded-full px-2 py-0.5 text-xs ${badge[t.status]}`}>{t.status.replace('_', ' ')}</span></div></Link>))}</div>}
      <p className="text-xs text-muted">Ontology: {ontology.map((o) => o.name).join(', ')}</p>
    </div>
  );
}
