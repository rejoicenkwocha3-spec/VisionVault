'use client';
import Link from 'next/link';
import { use, useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles, Trash2, Upload } from 'lucide-react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { useSigned } from '@/lib/useSigned';
import { FREE, limitsFor, type PlanId } from '@/lib/plans';

export type Asset = { id: string; filename: string; storage_path: string; mime: string | null; size_bytes: number; width: number | null; height: number | null; tags: string[]; caption: string | null };
const MAX = 10 * 1024 * 1024;
const dims = (f: File) => new Promise<{ w: number; h: number }>((res) => { const u = URL.createObjectURL(f); const i = new Image(); i.onload = () => { res({ w: i.naturalWidth, h: i.naturalHeight }); URL.revokeObjectURL(u); }; i.onerror = () => res({ w: 0, h: 0 }); i.src = u; });

export default function DatasetDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); const sb = supabaseBrowser(); const input = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(''); const [assets, setAssets] = useState<Asset[]>([]); const [err, setErr] = useState(''); const [busy, setBusy] = useState(''); const [aiBusy, setAiBusy] = useState<string | null>(null);
  const urls = useSigned(assets.map((a) => a.storage_path));
  const load = useCallback(async () => {
    const { data: d } = await sb.from('datasets').select('name').eq('id', id).maybeSingle(); setName(d?.name ?? 'Dataset not found');
    const { data } = await sb.from('assets').select('*').eq('dataset_id', id).order('created_at', { ascending: false }); setAssets((data as Asset[]) ?? []);
  }, [sb, id]);
  useEffect(() => { load(); }, [load]);

  async function upload(files: FileList | null) {
    if (!files?.length) return; setErr(''); const { data: { user } } = await sb.auth.getUser(); if (!user) return;
    const { data: prof } = await sb.from('profiles').select('plan').eq('id', user.id).single();
    const cap = (limitsFor((prof?.plan ?? 'free') as PlanId) ?? FREE).storageMb * 1024 * 1024;
    const { data: all } = await sb.from('assets').select('size_bytes'); let used = (all ?? []).reduce((s, r) => s + Number(r.size_bytes ?? 0), 0);
    for (const f of Array.from(files)) {
      if (!f.type.startsWith('image/')) { setErr(`${f.name}: only image files are supported right now.`); continue; }
      if (f.size > MAX) { setErr(`${f.name}: exceeds the 10 MB limit.`); continue; }
      if (used + f.size > cap) { setErr('Storage limit reached for your plan. Upgrade in Billing to add more.'); break; }
      setBusy(`Uploading ${f.name}…`);
      const path = `${user.id}/${id}/${crypto.randomUUID()}-${f.name.replace(/[^\w.\-]/g, '_')}`;
      const up = await sb.storage.from('assets').upload(path, f, { contentType: f.type }); if (up.error) { setErr(up.error.message); continue; }
      const { w, h } = await dims(f);
      const ins = await sb.from('assets').insert({ user_id: user.id, dataset_id: id, filename: f.name, storage_path: path, mime: f.type, size_bytes: f.size, width: w, height: h });
      if (ins.error) { await sb.storage.from('assets').remove([path]); setErr(ins.error.message); continue; } used += f.size;
    }
    setBusy(''); if (input.current) input.current.value = ''; load();
  }
  async function remove(a: Asset) { if (!confirm(`Delete ${a.filename}?`)) return; await sb.storage.from('assets').remove([a.storage_path]); await sb.from('assets').delete().eq('id', a.id); load(); }
  async function caption(a: Asset) {
    setAiBusy(a.id); setErr(''); const r = await fetch('/api/ai/caption', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ assetId: a.id }) });
    const j = await r.json(); if (!r.ok) setErr(j.error ?? 'AI failed'); setAiBusy(null); load();
  }
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Link href="/app/datasets" className="text-sm text-muted hover:underline">← Datasets</Link>
      <div className="flex flex-wrap items-end justify-between gap-4"><h1 className="text-4xl">{name}</h1>
        <div><input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => upload(e.target.files)} /><button className="btn-lime" onClick={() => input.current?.click()} disabled={!!busy}><Upload size={16} />{busy || 'Upload images'}</button></div></div>
      {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{err}</p>}
      {assets.length === 0 ? <p className="card p-12 text-center text-muted">No assets yet. Upload JPG, PNG or WebP images (max 10 MB each).</p> :
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{assets.map((a) => (
          <div key={a.id} className="card overflow-hidden">
            <div className="aspect-[4/3] bg-surface">{urls[a.storage_path] && /* eslint-disable-next-line @next/next/no-img-element */ <img src={urls[a.storage_path]} alt={a.caption ?? a.filename} className="h-full w-full object-cover" />}</div>
            <div className="p-3 text-sm"><p className="truncate font-medium">{a.filename}</p><p className="text-xs text-muted">{a.width}×{a.height}</p>{a.caption && <p className="mt-1 line-clamp-2 text-muted">{a.caption}</p>}
              <div className="mt-2 flex flex-wrap gap-1">{a.tags.slice(0, 5).map((t) => <span key={t} className="rounded-full bg-surface px-2 py-0.5 text-xs">{t}</span>)}</div>
              <div className="mt-3 flex justify-between"><button onClick={() => caption(a)} disabled={aiBusy === a.id} className="flex items-center gap-1 text-xs underline"><Sparkles size={13} />{aiBusy === a.id ? 'Working…' : 'AI caption & tags'}</button><button onClick={() => remove(a)} aria-label="Delete" className="text-muted hover:text-red-700"><Trash2 size={15} /></button></div></div>
          </div>))}</div>}
    </div>
  );
}
