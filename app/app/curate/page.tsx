'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { useSigned } from '@/lib/useSigned';
type A = { id: string; filename: string; storage_path: string; tags: string[]; caption: string | null; width: number | null; height: number | null; dataset_id: string };
export default function Curate() {
  const sb = supabaseBrowser(); const [assets, setAssets] = useState<A[]>([]); const [q, setQ] = useState(''); const [tag, setTag] = useState(''); const [sel, setSel] = useState<Set<string>>(new Set()); const [newTag, setNewTag] = useState(''); const [err, setErr] = useState('');
  const [minW, setMinW] = useState(0);
  const load = useCallback(async () => { const { data, error } = await sb.from('assets').select('id,filename,storage_path,tags,caption,width,height,dataset_id').order('created_at', { ascending: false }).limit(500); if (error) setErr(error.message); setAssets((data as A[]) ?? []); }, [sb]);
  useEffect(() => { load(); }, [load]);
  const allTags = useMemo(() => { const m = new Map<string, number>(); assets.forEach((a) => a.tags.forEach((t) => m.set(t, (m.get(t) ?? 0) + 1))); return [...m.entries()].sort((a, b) => b[1] - a[1]); }, [assets]);
  const shown = useMemo(() => assets.filter((a) => (!tag || a.tags.includes(tag)) && (a.width ?? 0) >= minW && (!q || `${a.filename} ${a.caption ?? ''} ${a.tags.join(' ')}`.toLowerCase().includes(q.toLowerCase()))), [assets, q, tag, minW]);
  const urls = useSigned(shown.slice(0, 120).map((a) => a.storage_path));
  const toggle = (id: string) => setSel((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  async function bulk(add: boolean) {
    const t = newTag.trim().toLowerCase(); if (!t || !sel.size) return; setErr('');
    for (const a of assets.filter((x) => sel.has(x.id))) { const tags = add ? Array.from(new Set([...a.tags, t])) : a.tags.filter((x) => x !== t); const { error } = await sb.from('assets').update({ tags }).eq('id', a.id); if (error) { setErr(error.message); break; } }
    setSel(new Set()); load();
  }
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div><h1 className="text-4xl">Curate</h1><p className="mt-2 text-muted">Search every asset across datasets, filter by tag and size, and tag in bulk. {assets.length} assets indexed.</p></div>
      <div className="card grid gap-3 p-4 lg:grid-cols-[2fr_1fr_1fr]"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search filenames, captions and tags…" className="input" />
        <select value={tag} onChange={(e) => setTag(e.target.value)} className="input"><option value="">All tags</option>{allTags.map(([t, n]) => <option key={t} value={t}>{t} ({n})</option>)}</select>
        <select value={minW} onChange={(e) => setMinW(Number(e.target.value))} className="input"><option value={0}>Any width</option><option value={640}>≥ 640 px</option><option value={1280}>≥ 1280 px</option><option value={1920}>≥ 1920 px</option></select></div>
      {sel.size > 0 && <div className="card flex flex-wrap items-center gap-3 border-ink p-4"><span className="text-sm">{sel.size} selected</span><input value={newTag} onChange={(e) => setNewTag(e.target.value)} placeholder="tag" className="input !w-48 !py-2" /><button onClick={() => bulk(true)} className="btn-lime !py-2">Add tag</button><button onClick={() => bulk(false)} className="btn-ghost !py-2">Remove tag</button><button onClick={() => setSel(new Set())} className="text-sm underline">Clear</button></div>}
      {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{err}</p>}
      <p className="text-sm text-muted">{shown.length} results</p>
      {shown.length === 0 ? <p className="card p-10 text-center text-muted">Nothing matches. Upload images in Datasets first, or loosen the filters.</p> :
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">{shown.slice(0, 120).map((a) => (
          <button key={a.id} onClick={() => toggle(a.id)} className={`card overflow-hidden text-left ${sel.has(a.id) ? 'ring-2 ring-ink' : ''}`}><div className="aspect-square bg-surface">{urls[a.storage_path] && /* eslint-disable-next-line @next/next/no-img-element */ <img src={urls[a.storage_path]} alt={a.caption ?? a.filename} className="h-full w-full object-cover" />}</div><div className="p-2"><p className="truncate text-xs">{a.filename}</p><div className="mt-1 flex flex-wrap gap-1">{a.tags.slice(0, 3).map((t) => <span key={t} className="rounded-full bg-surface px-1.5 text-[10px]">{t}</span>)}</div></div></button>))}</div>}
    </div>
  );
}
