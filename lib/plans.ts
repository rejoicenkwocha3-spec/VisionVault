export type PlanId = 'free' | 'starter' | 'team' | 'enterprise';
export const PLANS = [
  { id: 'starter' as const, name: 'Starter', price: 47, blurb: 'Individuals and small teams prototyping their first vision applications.',
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER, credits: 500, storageMb: 1024,
    features: ['Image annotation toolkit', 'Nested ontologies', 'Customisable review workflows', 'Self-serve support'] },
  { id: 'team' as const, name: 'Team', price: 57, blurb: 'Teams building, managing and scaling several AI applications.', popular: true,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_TEAM, credits: 2500, storageMb: 5120,
    features: ['Everything in Starter', 'Data agents (AI queries)', 'Performance analytics', 'Model evaluation', 'Onboarding support'] },
  { id: 'enterprise' as const, name: 'Enterprise', price: 97, blurb: 'Companies shipping many AI applications across several teams.',
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_ENTERPRISE, credits: 10000, storageMb: 20480,
    features: ['Everything in Team', 'Multiple workspaces', 'Single sign-on (SSO)', 'Enterprise SLA & support', 'VPC & on-prem options'] },
];
export const FREE = { credits: 50, storageMb: 100 };
export const limitsFor = (plan: PlanId) =>
  plan === 'free' ? FREE : PLANS.find((p) => p.id === plan) ?? FREE;
