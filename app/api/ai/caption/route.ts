import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase/server';
import { geminiJson, GeminiError } from '@/lib/gemini';
import { spendCredits, CreditError } from '@/lib/credits';

const out = z.object({ caption: z.string().max(500), tags: z.array(z.string().max(40)).max(12) });
export async function POST(req: Request) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 });
  const body = z.object({ assetId: z.string().uuid() }).safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  try {
    const { data: asset } = await sb.from('assets').select('*').eq('id', body.data.assetId).single(); // RLS: own rows only
    if (!asset || !String(asset.mime).startsWith('image/')) return NextResponse.json({ error: 'Asset not found or not an image' }, { status: 404 });
    if (asset.size_bytes > 6_000_000) return NextResponse.json({ error: 'Image too large for AI captioning (max 6 MB).' }, { status: 413 });
    const { data: file } = await sb.storage.from('assets').download(asset.storage_path);
    if (!file) return NextResponse.json({ error: 'Could not read file' }, { status: 404 });
    await spendCredits(sb, user.id, 'caption', 1);
    const b64 = Buffer.from(await file.arrayBuffer()).toString('base64');
    const raw = await geminiJson<unknown>([{ text: 'Describe this image in one factual sentence and give 3-8 short lowercase tags useful for searching a computer-vision dataset.' }, { inlineData: { mimeType: asset.mime, data: b64 } }],
      { type: 'OBJECT', properties: { caption: { type: 'STRING' }, tags: { type: 'ARRAY', items: { type: 'STRING' } } }, required: ['caption', 'tags'] });
    const res = out.parse(raw);
    const tags = Array.from(new Set([...(asset.tags ?? []), ...res.tags.map((t) => t.toLowerCase().trim()).filter(Boolean)]));
    await sb.from('assets').update({ caption: res.caption, tags }).eq('id', asset.id);
    return NextResponse.json({ caption: res.caption, tags });
  } catch (e) {
    if (e instanceof CreditError || e instanceof GeminiError) return NextResponse.json({ error: e.message }, { status: e.status });
    return NextResponse.json({ error: 'Captioning failed' }, { status: 500 });
  }
}
