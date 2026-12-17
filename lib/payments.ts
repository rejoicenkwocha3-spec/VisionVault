import { PLANS } from './plans';
/** Build a Stripe Payment Link URL tagged with the signed-in user so the webhook can attribute the purchase. */
export function checkoutUrl(planId: string, user?: { id: string; email?: string | null } | null) {
  const plan = PLANS.find((p) => p.id === planId);
  if (!plan?.link) return '/contact-us';
  if (!user) return `/signup?plan=${planId}`;
  const u = new URL(plan.link);
  u.searchParams.set('client_reference_id', user.id);
  if (user.email) u.searchParams.set('prefilled_email', user.email);
  return u.toString();
}
