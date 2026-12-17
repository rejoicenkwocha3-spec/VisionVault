'use client';
import Link from 'next/link';
import { use, useCallback, useEffect, useRef, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { useSigned } from '@/lib/useSigned';

type Box = { id: string; label: string; x: number; y: number; w: number; h: number }; // normalised 0..1
type Onto = { name: string; color: string };
const uid = () => crypto.randomUUID().slice(0, 8);

export default function Annotate({ params }: { params: Promise<{ id: string; taskId: string }> }) {
  const { id, taskId } = use(params); const sb = supabaseBrowser(); const wrap = useRef<HTMLDivElement>(null);
  const [path, setPath] = useState(''); const [fname, setFname] = useState(''); const [onto, setOnto] = useState<Onto[]>([]); const [cur, setCur] = useState(0);
  const [boxes, setBoxes] = useState<Box[]>([]); const [sel, setSel] = useState<string | null>(null); const [draft, setDraft] = useState<Box | null>(null); const [status, setStatus] = useState('todo');
  const [msg, setMsg] = useState(''); const [dirty, setDirty] = useState(false); const [siblings, setSiblings] = useState<string[]>([]);
  const url = useSigned(path ? [path] : [])[path];
  useEffect(() => { (async () => {
    const { data: t } = await sb.from('tasks').select('annotations,status,assets(filename,storage_path)').eq('id', taskId).maybeSingle();
    const { data: p } = await sb.from('projects').select('ontology').eq('id', id).maybeSingle();
    const { data: all } = await sb.from('tasks').select('id').eq('project_id', id).order('updated_at', { ascending: true });
    if (t) { const a = t.assets as unknown as { filename: string; storage_path: string }; setPath(a.storage_path); setFname(a.filename); setBoxes((t.annotations as Box[]) ?? []); setStatus(t.status); }
    setOnto(p?.ontology ?? []); setSiblings((all ?? []).map((r) => r.id));
  })(); }, [sb, id, taskId]);

  const pt = (e: React.PointerEvent) => { const r = wrap.current!.getBoundingClientRect(); return { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) }; };
  const origin = useRef<{ x: number; y: number } | null>(null);
  function down(e: React.PointerEvent) { if ((e.target as HTMLElement).dataset.box) return; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); origin.current = pt(e); setSel(null); setDraft({ id: 'draft', label: onto[cur]?.name ?? '', x: origin.current.x, y: origin.current.y, w: 0, h: 0 }); }
  function move(e: React.PointerEvent) { if (!origin.current) return; const p = pt(e); const o = origin.current; setDraft({ id: 'draft', label: onto[cur]?.name ?? '', x: Math.min(o.x, p.x), y: Math.min(o.y, p.y), w: Math.abs(p.x - o.x), h: Math.abs(p.y - o.y) }); }
  function up() { if (draft && draft.w > 0.01 && draft.h > 0.01 && onto[cur]) { const b = { ...draft, id: uid() }; setBoxes((x) => [...x, b]); setSel(b.id); setDirty(true); } origin.current = null; setDraft(null); }
  const del = useCallback(() => { if (!sel) return; setBoxes((b) => b.filter((x) => x.id !== sel)); setSel(null); setDirty(true); }, [sel]);
  useEffect(() => { const k = (e: KeyboardEvent) => { const tag = (e.target as HTMLElement).tagName; if (tag === 'INPUT' || tag === 'SELECT') return; if (e.key === 'Delete' || e.key === 'Backspace') del(); const n = Number(e.key); if (n >= 1 && n <= onto.length) setCur(n - 1); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [del, onto.length]);

  async function save(next?: string) {
    setMsg('Saving…'); const st = next ?? status;
    const { error } = await sb.from('tasks').update({ annotations: boxes, status: st, updated_at: new Date().toISOString() }).eq('id', taskId);
    if (error) return setMsg(error.message); setStatus(st); setDirty(false); setMsg('Saved'); return true;
  }
  const idx = siblings.indexOf(taskId); const nextId = idx >= 0 ? siblings[idx + 1] : undefined;
  const color = (l: string) => onto.find((o) => o.name === l)?.color ?? '#999';
  const all = draft ? [...boxes, draft] : boxes;
  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><Link href={`/app/projects/${id}`} className="text-sm text-muted hover:underline">← Project</Link><h1 className="text-2xl">{fname}</h1></div>
        <div className="flex flex-wrap items-center gap-2"><span className="text-sm text-muted">{msg}{dirty && ' · unsaved changes'}</span>
          <button className="btn-ghost !py-2" onClick={() => save()}>Save</button><button className="btn-ghost !py-2" onClick={() => save('in_review')}>Send to review</button>
          <button className="btn-lime !py-2" onClick={async () => { if (await save('done') && nextId) location.href = `/app/projects/${id}/annotate/${nextId}`; }}>Approve{nextId ? ' & next' : ''}</button></div></div>
      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="card flex items-center justify-center bg-[#111] p-2">
          <div ref={wrap} className="relative inline-block max-w-full touch-none select-none" style={{ cursor: 'crosshair' }} onPointerDown={down} onPointerMove={move} onPointerUp={up}>
            {url ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={url} alt={fname} draggable={false} className="block max-h-[72vh] max-w-full" /> : <div className="h-96 w-[600px] max-w-full animate-pulse bg-white/10" />}
            {all.map((b) => <div key={b.id} data-box="1" onPointerDown={(e) => { e.stopPropagation(); if (b.id !== 'draft') setSel(b.id); }} className="absolute" style={{ left: `${b.x * 100}%`, top: `${b.y * 100}%`, width: `${b.w * 100}%`, height: `${b.h * 100}%`, border: `2px solid ${color(b.label)}`, background: sel === b.id ? `${color(b.label)}44` : `${color(b.label)}18`, cursor: 'pointer' }}><span className="absolute -top-5 left-[-2px] whitespace-nowrap px-1 font-mono text-[10px] text-black" style={{ background: color(b.label) }}>{b.label}</span></div>)}
          </div>
        </div>
        <aside className="space-y-4">
          <div className="card p-4"><p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">Class (keys 1–{onto.length})</p><div className="space-y-1">{onto.map((o, i) => <button key={o.name} onClick={() => { setCur(i); if (sel) { setBoxes((b) => b.map((x) => x.id === sel ? { ...x, label: o.name } : x)); setDirty(true); } }} className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm ${cur === i ? 'bg-ink text-white' : 'hover:bg-surface'}`}><i className="h-3 w-3 rounded-full" style={{ background: o.color }} />{o.name}<span className="ml-auto font-mono text-xs opacity-60">{i + 1}</span></button>)}</div></div>
          <div className="card p-4"><p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">Annotations ({boxes.length})</p><ul className="max-h-60 space-y-1 overflow-auto text-sm">{boxes.map((b) => <li key={b.id}><button onClick={() => setSel(b.id)} className={`w-full rounded px-2 py-1 text-left ${sel === b.id ? 'bg-surface' : ''}`}>{b.label} · {(b.w * 100).toFixed(0)}×{(b.h * 100).toFixed(0)}%</button></li>)}</ul>{sel && <button onClick={del} className="mt-3 text-sm text-red-700 underline">Delete selected</button>}</div>
          <p className="text-xs text-muted">Drag on the image to draw a box. Select a box and press Delete to remove it. Status: <b>{status.replace('_', ' ')}</b></p>
        </aside>
      </div>
    </div>
  );
}
