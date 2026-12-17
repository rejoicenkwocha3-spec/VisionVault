import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import { CtaBand, Quote } from '@/components/ui';
import { CASES } from '@/lib/pages';
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(CASES).map((slug) => ({ slug }));
export default async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const c = (CASES as Record<string, (typeof CASES)[keyof typeof CASES]>)[(await params).slug]; if (!c) notFound();
  return (<>
    <PageHero eyebrow={`Customer story · ${c.name}`} title={c.title} />
    <section className="gutter grid gap-10 py-16 lg:grid-cols-[1.3fr_1fr]">
      <p className="text-xl leading-relaxed">{c.body}</p>
      <div className="grid gap-6">{c.stats.map(([n, l]) => <div key={l} className="card p-8"><p className="text-6xl font-light">{n}</p><p className="text-muted">{l}</p></div>)}</div>
    </section>
    <Quote text={c.quote} name={`${c.name} team`} role="VisionVault customer" dark />
    <CtaBand />
  </>);
}
