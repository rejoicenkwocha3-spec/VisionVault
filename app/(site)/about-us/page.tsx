import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CtaBand } from '@/components/ui';
export const metadata = { title: 'About us' };
export default function About() {
  return (<>
    <PageHero eyebrow="About" title="The data layer behind the world's leading AI" sub="Powering multimodal AI development from first training run to real-world deployment."><Link href="/careers" className="mt-8 inline-block underline underline-offset-4">View open roles →</Link></PageHero>
    <section className="gutter grid gap-6 py-10 sm:grid-cols-3">
      {[['Backed by', 'Leading venture investors'], ['Total funding', '$110M'], ['Powering AI for', '300+ teams']].map(([l, v]) => <div key={l} className="rounded-card bg-surface p-10"><p className="font-mono text-xs uppercase tracking-widest text-muted">{l}</p><p className="mt-6 text-4xl font-light tracking-tight">{v}</p></div>)}
    </section>
    <section className="gutter py-16 text-center"><h2 className="h-section mx-auto max-w-3xl">Trusted by 300+ of the world&apos;s top AI teams</h2><p className="mt-5 text-xl">From first training run to real-world deployment — at any scale, for any use case.</p></section>
    <section className="gutter py-6"><div className="rounded-card bg-plum p-10 text-center text-white sm:p-20"><h2 className="h-section">Join us and shape the future of AI</h2><p className="mt-5 text-xl text-white/80">We&apos;re hiring across engineering, product and go-to-market.</p><Link href="/careers" className="btn-lime mt-8">View open roles →</Link></div></section>
    <CtaBand />
  </>);
}
