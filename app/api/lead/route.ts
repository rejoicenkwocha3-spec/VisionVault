import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';

const schema = z.object({
  kind: z.enum(['demo', 'contact', 'newsletter']), email: z.string().email().max(200),
  name: z.string().max(200).optional(), company: z.string().max(200).optional(), interest: z.string().max(100).optional(), message: z.string().max(4000).optional(),
});
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  // anon key + an insert-only RLS policy on `leads` (see migration 002). Nothing readable from the client.
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { error } = await sb.from('leads').insert(parsed.data);
  if (error) return NextResponse.json({ error: 'Could not save' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
