import Link from 'next/link';
import { supabaseServer } from '@/lib/supabase/server';
import { MiniBars } from '@/components/visuals';
export default async function Dashboard() {
  const sb = await supabaseServer();
  const count = async (t: string) => (await sb.from(t).select('*', { count: 'exact', head: true })).count ?? 0;
  const [ds, assets, projects, done, evals] = await Promise.all([count('datasets'), count('assets'), count('projects'), sb.from('tasks').select('*', { count: 'exact', head: true }).eq('status', 'done').then((r) => r.count ?? 0), count('eval_tasks')]);
  const { data: ev } = await sb.from('usage_events').select('kind, credits, created_at').order('created_at', { ascending: false }).limit(6);
  const stats = [['Datasets', ds, '/app/datasets'], ['Assets', assets, '/app/curate'], ['Projects', projects, '/app/projects'], ['Tasks done', done, '/app/projects'], ['Evaluations', evals, '/app/evaluate']];
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div><h1 className="text-4xl">Dashboard</h1><p className="mt-2 text-muted">Your data pipeline at a glance.</p></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{stats.map(([l, n, h]) => <Link key={String(l)} href={String(h)} className="card p-5 transition hover:shadow-md"><p className="text-sm text-muted">{l}</p><p className="mt-2 text-4xl font-light">{n}</p></Link>)}</div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6"><h2 className="text-xl font-normal tracking-tight">Get started</h2><ol className="mt-4 space-y-3 text-[15px]">{[['Create a dataset and upload images', '/app/datasets'], ['Create a project with an ontology', '/app/projects'], ['Label tasks with the annotation editor', '/app/projects'], ['Curate with tags, search and AI captions', '/app/curate'], ['Compare model outputs in Evaluate', '/app/evaluate']].map(([t, h], i) => <li key={t}><Link href={h} className="flex gap-3 hover:underline"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime text-xs">{i + 1}</span>{t}</Link></li>)}</ol></div>
        <div className="card p-6"><h2 className="text-xl font-normal tracking-tight">Recent AI usage</h2>{(ev ?? []).length === 0 ? <p className="mt-4 text-muted">No AI usage yet.</p> : <ul className="mt-4 divide-y divide-line text-sm">{ev!.map((e, i) => <li key={i} className="flex justify-between py-2"><span className="capitalize">{e.kind}</span><span className="text-muted">{e.credits} credit · {new Date(e.created_at).toLocaleString()}</span></li>)}</ul>}<MiniBars className="mt-6 h-16" /></div>
      </div>
    </div>
  );
}
