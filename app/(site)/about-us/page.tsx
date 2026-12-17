import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CtaBand } from '@/components/ui';
export const metadata = { title: 'About us' };
export default function About() {
  return (<>
    <PageHero eyebrow="About" title="The data layer for visual AI" sub="VisionVault helps teams annotate, curate and evaluate the data their models learn from — in one workspace, with your data kept private to your account." />
    <section className="gutter grid gap-6 py-10 sm:grid-cols-3">
      {[['Annotate', 'Label images with custom ontologies and review workflows.'], ['Curate', 'Search, tag and organise every asset you upload.'], ['Evaluate', 'Compare model outputs with structured human and AI judgement.']].map(([t, d]) => <div key={t} className="rounded-card bg-surface p-10"><h2 className="text-3xl font-light tracking-tight">{t}</h2><p className="mt-4 text-muted">{d}</p></div>)}
    </section>
    <section className="gutter py-6 text-center"><Link href="/contact-us" className="underline underline-offset-4">Get in touch</Link></section>
    <CtaBand />
  </>);
}
