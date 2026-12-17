import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PAGES, PAGE_BY_SLUG, vizFor } from '@/lib/pages';
import VizBlock from '@/components/Viz';
import { Btn, CtaBand, Faq, Quote } from '@/components/ui';

export const dynamicParams = false;
export const generateStaticParams = () => PAGES.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = PAGE_BY_SLUG[(await params).slug]; return p ? { title: p.label, description: p.sub } : {};
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = PAGE_BY_SLUG[(await params).slug]; if (!p) notFound();
  const dark = p.tone === 'dark';
  return (
    <>
      <section className="gutter pt-6">
        <div className={`rounded-card px-6 py-20 text-center sm:py-32 ${dark ? 'bg-plum text-white' : p.tone === 'mist' ? 'bg-mist' : 'bg-surface'}`}>
          <p className={`mb-6 font-mono text-xs uppercase tracking-[0.18em] ${dark ? 'text-white/60' : 'text-muted'}`}>{p.group}</p>
          <h1 className="h-section mx-auto max-w-5xl">{p.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl">{p.sub}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3"><Btn href="/signup" kind="lime">Explore the product</Btn><Btn href="/book-demo">Speak to an AI expert</Btn></div>
        </div>
      </section>
      {p.stats && <section className="gutter py-14"><div className="grid gap-8 text-center sm:grid-cols-3">{p.stats.map(([n, l]) => <div key={l}><p className="text-6xl font-light tracking-tight">{n}</p><p className="mt-2 text-muted">{l}</p></div>)}</div></section>}
      {p.chips && <section className="gutter pb-6 text-center"><h2 className="h-section mb-6">Everything you need to label, build and align</h2><div className="flex flex-wrap justify-center gap-2">{p.chips.map((c) => <span key={c} className="rounded-full border border-line bg-white px-4 py-1.5 text-sm">{c}</span>)}</div></section>}
      <section className="gutter space-y-6 py-10">
        {p.features.map((f, i) => (
          <div key={f.h} className={`grid items-center gap-10 rounded-card p-5 sm:p-10 lg:grid-cols-2 lg:p-14 ${i % 2 ? 'bg-mist' : 'bg-surface'}`}>
            <div className={i % 2 ? 'lg:order-2' : ''}><VizBlock kind={vizFor(i, p.viz)} /></div>
            <div><p className="mb-3 font-mono text-xs text-muted">0{i + 1}</p><h2 className="h-card">{f.h}</h2><p className="mt-5 max-w-md text-lg">{f.p}</p></div>
          </div>
        ))}
      </section>
      {p.quote && <Quote {...p.quote} dark />}
      <Faq items={p.faq} />
      <CtaBand />
    </>
  );
}
