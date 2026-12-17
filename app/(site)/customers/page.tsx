import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { CtaBand } from '@/components/ui';
import { CASES } from '@/lib/pages';
export const metadata = { title: 'Customers' };
export default function Customers() {
  return (<>
    <PageHero eyebrow="Customers" title="The teams building with VisionVault" sub="From autonomous vehicles to digital surgery, 300+ AI teams rely on VisionVault for the data behind their models." />
    <section className="gutter grid gap-6 py-10 md:grid-cols-3">
      {Object.entries(CASES).map(([slug, c], i) => (
        <Link key={slug} href={`/customers/${slug}`} className={`flex min-h-[380px] flex-col justify-between rounded-card p-8 transition hover:-translate-y-1 hover:shadow-xl ${i === 0 ? 'bg-night text-white' : i === 1 ? 'bg-surface' : 'bg-[#e6e1d9]'}`}>
          <p className="font-mono text-xs uppercase tracking-widest opacity-60">{c.name}</p>
          <div><h2 className="text-3xl font-light tracking-tight">{c.title}</h2><span className="mt-6 inline-flex items-center gap-1 underline underline-offset-4">Read the story <ArrowUpRight size={16} /></span></div>
        </Link>))}
    </section>
    <CtaBand />
  </>);
}
