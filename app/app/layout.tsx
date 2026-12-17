import { redirect } from 'next/navigation';
import AppShell from '@/components/AppShell';
import { supabaseServer } from '@/lib/supabase/server';
import { limitsFor, type PlanId } from '@/lib/plans';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'App' };
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');
  let { data: profile } = await sb.from('profiles').select('plan, credits_used').eq('id', user.id).maybeSingle();
  if (!profile) { await sb.from('profiles').insert({ id: user.id }); profile = { plan: 'free', credits_used: 0 }; }
  const { data: notes } = await sb.from('notifications').select('id,title,body,read').order('created_at', { ascending: false }).limit(8);
  const plan = (profile.plan ?? 'free') as PlanId;
  return <AppShell email={user.email ?? ''} plan={plan} used={profile.credits_used ?? 0} limit={limitsFor(plan).credits} notes={notes ?? []}>{children}</AppShell>;
}
