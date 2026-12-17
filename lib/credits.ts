import type { SupabaseClient } from '@supabase/supabase-js';
import { limitsFor, type PlanId } from './plans';
export class CreditError extends Error { status = 402; }
/** Verify the user has credits left, then record usage. Throws CreditError when the monthly allowance is spent. */
export async function spendCredits(sb: SupabaseClient, userId: string, kind: string, n = 1) {
  const { data: p, error } = await sb.from('profiles').select('plan, credits_used').eq('id', userId).single();
  if (error || !p) throw new Error('Profile not found');
  const limit = limitsFor(p.plan as PlanId).credits;
  if (p.credits_used + n > limit) throw new CreditError(`You have used all ${limit} AI credits on the ${p.plan} plan. Upgrade in Billing for more.`);
  await sb.rpc('bump_credits', { n });
  await sb.from('usage_events').insert({ user_id: userId, kind, credits: n });
}
