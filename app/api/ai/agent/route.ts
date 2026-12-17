import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase/server';
import { geminiJson, GeminiError } from '@/lib/gemini';
import { spendCredits, CreditError } from '@/lib/credits';

/** The model only emits a *structured filter*; the query itself is executed deterministically by us. */
const filter = z.object({
  keywords: z.array(z.string().max(60)).max(8).default([]), tags: z.array(z.string().max(40)).max(8).default([]),
  min_width: z.number().int().min(0).nullable().default(null), max_width: z.number().int().min(0).nullable().default(null),
  mime_prefix: z.enum(['image/', 'video/', 'audio/', 'application/']).nullable().default(null), explanation: z.string().max(400).default(''),
});
export async function POST(req: Request) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 });
  const body = z.object({ question: z.string().min(3).max(500) }).safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: 'Ask a question of 3-500 characters.' }, { status: 400 });
  try {
    const { data: plan } = await sb.from('profiles').select('plan').eq('id', user.id).single();
    if (!plan || plan.plan === 'free') return NextResponse.json({ error: 'Data agents are available on the Team and Enterprise plans.' }, { status: 403 });
    if (plan.plan === 'starter') return NextResponse.json({ error: 'Data agents are available on the Team and Enterprise plans.' }, { status: 403 });
    await spendCredits(sb, user.id, 'agent', 1);
    const { data: tagRows } = await sb.from('assets').select('tags').limit(500);
    const known = Array.from(new Set((tagRows ?? []).flatMap((r) => r.tags as string[]))).slice(0, 80);
    const raw = await geminiJson<unknown>([{ text: `Convert the user's request into a search filter over an image dataset. Known tags: ${JSON.stringify(known)}. Only use tags from that list when they clearly apply; otherwise use keywords (matched against filename and caption). Request: ${body.data.question}` }],
      { type: 'OBJECT', properties: { keywords: { type: 'ARRAY', items: { type: 'STRING' } }, tags: { type: 'ARRAY', items: { type: 'STRING' } }, min_width: { type: 'INTEGER', nullable: true }, max_width: { type: 'INTEGER', nullable: true }, mime_prefix: { type: 'STRING', nullable: true }, explanation: { type: 'STRING' } }, required: ['keywords', 'tags', 'explanation'] });
    const f = filter.parse(raw);
    let q = sb.from('assets').select('id, filename, storage_path, tags, caption, width, height').order('created_at', { ascending: false }).limit(100);
    if (f.tags.length) q = q.overlaps('tags', f.tags);
    if (f.min_width != null) q = q.gte('width', f.min_width);
    if (f.max_width != null) q = q.lte('width', f.max_width);
    if (f.mime_prefix) q = q.like('mime', `${f.mime_prefix}%`);
    for (const k of f.keywords) { const s = k.replace(/[%,()]/g, ''); if (s) q = q.or(`filename.ilike.%${s}%,caption.ilike.%${s}%`); }
    const { data, error } = await q; if (error) throw error;
    return NextResponse.json({ filter: f, results: data ?? [] });
  } catch (e) {
    if (e instanceof CreditError || e instanceof GeminiError) return NextResponse.json({ error: e.message }, { status: e.status });
    return NextResponse.json({ error: 'Agent query failed' }, { status: 500 });
  }
}
