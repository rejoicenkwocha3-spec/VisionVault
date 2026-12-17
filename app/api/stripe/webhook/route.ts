import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabaseAdmin } from '@/lib/supabase/server';
import { PLANS } from '@/lib/plans';

export const runtime = 'nodejs';
/** Stripe signature check (v1, HMAC-SHA256, 5 min tolerance) — implemented directly to avoid an extra dependency. */
function verify(payload: string, header: string, secret: string) {
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]));
  if (!parts.t || !parts.v1) return false;
  if (Math.abs(Date.now() / 1000 - Number(parts.t)) > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${parts.t}.${payload}`).digest('hex');
  return header.split(',').filter((p) => p.startsWith('v1=')).some((p) => { const v = p.slice(3); return v.length === expected.length && crypto.timingSafeEqual(Buffer.from(v), Buffer.from(expected)); });
}
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 });
  const payload = await req.text();
  if (!verify(payload, req.headers.get('stripe-signature') ?? '', secret)) return NextResponse.json({ error: 'Bad signature' }, { status: 400 });
  const event = JSON.parse(payload);
  if (event.type === 'checkout.session.completed') {
    const s = event.data.object;
    if (s.payment_status !== 'paid' && s.payment_status !== 'no_payment_required') return NextResponse.json({ ok: true, skipped: 'unpaid' });
    const userId: string | undefined = s.client_reference_id;
    const cents: number = s.amount_total ?? 0;
    const plan = PLANS.find((p) => p.price * 100 === cents); // payment links are fixed-price: $47 / $57 / $97
    if (!userId || !plan) return NextResponse.json({ ok: true, skipped: 'unmatched' });
    const admin = supabaseAdmin();
    await admin.from('subscriptions').upsert({ user_id: userId, plan: plan.id, status: 'active', stripe_session_id: s.id, stripe_customer: s.customer, amount_cents: cents }, { onConflict: 'stripe_session_id' });
    await admin.from('profiles').update({ plan: plan.id }).eq('id', userId);
    await admin.from('notifications').insert({ user_id: userId, title: `Welcome to ${plan.name}`, body: 'Your payment was confirmed and your plan is now active.' });
  }
  if (event.type === 'customer.subscription.deleted') {
    const admin = supabaseAdmin();
    const { data } = await admin.from('subscriptions').select('user_id').eq('stripe_customer', event.data.object.customer).limit(1);
    if (data?.[0]) { await admin.from('profiles').update({ plan: 'free' }).eq('id', data[0].user_id); await admin.from('subscriptions').update({ status: 'canceled' }).eq('stripe_customer', event.data.object.customer); }
  }
  return NextResponse.json({ received: true });
}
