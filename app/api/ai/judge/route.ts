import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase/server';
import { geminiJson, GeminiError } from '@/lib/gemini';
import { spendCredits, CreditError } from '@/lib/credits';

const verdict = z.object({ winner: z.enum(['A', 'B', 'tie']), confidence: z.number().min(0).max(1), rationale: z.string().max(800) });
export async function POST(req: Request) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 });
  const body = z.object({ taskId: z.string().uuid() }).safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  try {
    const { data: t } = await sb.from('eval_tasks').select('*').eq('id', body.data.taskId).single();
    if (!t) return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    await spendCredits(sb, user.id, 'judge', 1);
    const raw = await geminiJson<unknown>([{ text: `You are an impartial evaluator. Given a prompt and two candidate outputs, decide which is better (accuracy, helpfulness, clarity). Prompt: ${t.prompt}\n\nOutput A: ${t.output_a}\n\nOutput B: ${t.output_b}` }],
      { type: 'OBJECT', properties: { winner: { type: 'STRING', enum: ['A', 'B', 'tie'] }, confidence: { type: 'NUMBER' }, rationale: { type: 'STRING' } }, required: ['winner', 'confidence', 'rationale'] });
    const v = verdict.parse(raw);
    await sb.from('eval_tasks').update({ ai_verdict: v }).eq('id', t.id);
    return NextResponse.json(v);
  } catch (e) {
    if (e instanceof CreditError || e instanceof GeminiError) return NextResponse.json({ error: e.message }, { status: e.status });
    return NextResponse.json({ error: 'Judging failed' }, { status: 500 });
  }
}
