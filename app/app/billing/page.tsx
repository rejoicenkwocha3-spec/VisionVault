import { Check } from 'lucide-react';
import { supabaseServer } from '@/lib/supabase/server';
import { PLANS, limitsFor, type PlanId } from '@/lib/plans';
import { checkoutUrl } from '@/lib/payments';
export const dynamic = 'force-dynamic';
export default async function Billing() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const { data: prof } = await sb.from('profiles').select('plan,credits_used').eq('id', user!.id).single();
  const { data: subs } = await sb.from('subscriptions').select('plan,status,amount_cents,created_at').order('created_at', { ascending: false });
  const { data: sizes } = await sb.from('assets').select('size_bytes'); const usedMb = (sizes ?? []).reduce((s, r) => s + Number(r.size_bytes ?? 0), 0) / 1048576;
  const plan = (prof?.plan ?? 'free') as PlanId; const lim = limitsFor(plan);
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div><h1 className="text-4xl">Billing</h1><p className="mt-2 text-muted">Your plan, usage and payment history.</p></div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-6"><p className="text-sm text-muted">Current plan</p><p className="mt-2 text-4xl font-light capitalize">{plan}</p></div>
        <div className="card p-6"><p className="text-sm text-muted">AI credits</p><p className="mt-2 text-4xl font-light">{prof?.credits_used ?? 0}<span className="text-lg text-muted"> / {lim.credits}</span></p></div>
        <div className="card p-6"><p className="text-sm text-muted">Storage</p><p className="mt-2 text-4xl font-light">{usedMb.toFixed(1)}<span className="text-lg text-muted"> / {lim.storageMb} MB</span></p></div>
      </div>
      <div className="grid gap-5 md:grid-cols-3">{PLANS.map((p) => (
        <div key={p.id} className={`card flex flex-col p-6 ${plan === p.id ? 'border-ink' : ''}`}><h2 className="text-2xl font-normal">{p.name}</h2><p className="mt-2 text-4xl font-light">${p.price}<span className="text-base text-muted">/mo</span></p>
          <ul className="my-5 flex-1 space-y-2 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0" />{f}</li>)}</ul>
          {plan === p.id ? <span className="btn-ghost cursor-default">Current plan</span> : <a href={checkoutUrl(p.id, user)} className={p.popular ? 'btn-lime' : 'btn-ghost'}>Upgrade to {p.name}</a>}</div>))}</div>
      <p className="rounded-xl bg-surface p-4 text-sm text-muted">Your plan updates automatically once Stripe confirms the payment to our server (verified webhook). Returning from checkout alone does not change your plan — if it has not changed after a minute, contact support.</p>
      <div className="card p-6"><h2 className="text-xl font-normal">Payment history</h2>{(subs ?? []).length === 0 ? <p className="mt-3 text-muted">No payments yet.</p> : <ul className="mt-3 divide-y divide-line text-sm">{subs!.map((s, i) => <li key={i} className="flex justify-between py-2"><span className="capitalize">{s.plan} · {s.status}</span><span>${((s.amount_cents ?? 0) / 100).toFixed(2)} · {new Date(s.created_at).toLocaleDateString()}</span></li>)}</ul>}</div>
    </div>
  );
}
