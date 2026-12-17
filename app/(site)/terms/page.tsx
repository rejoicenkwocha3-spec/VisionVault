import PageHero from '@/components/PageHero';
export const metadata = { title: 'Terms of Service' };
export default function Legal() {
  return (<><PageHero title="Terms of Service" sub="Last updated December 2026" />
    <section className="gutter py-12"><article className="mx-auto max-w-3xl space-y-6 text-lg text-muted">
      <p><strong className="text-ink">Draft notice.</strong> This page is a placeholder and must be replaced with text reviewed by qualified counsel before launch.</p>
      <p>It should cover: who operates VisionVault, what data is collected and why, retention, sub-processors (Supabase, Stripe, Google), user rights, and contact details.</p>
    </article></section></>);
}
