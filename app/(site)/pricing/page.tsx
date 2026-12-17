import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Minus } from 'lucide-react';
import { PLANS } from '@/lib/plans';
import { checkoutUrl } from '@/lib/payments';
import { supabaseServer } from '@/lib/supabase/server';
import { CtaBand, Quote } from '@/components/ui';

export const metadata: Metadata = { title: 'Pricing', description: 'Simple plans that grow from prototype to production.' };
export const dynamic = 'force-dynamic';

type Cell = true | false | string;
const rows: { group: string; items: [string, Cell, Cell, Cell][] }[] = [
  { group: 'Platform', items: [['API & SDK', true, true, true], ['Multiple workspaces', false, false, true], ['Single sign-on (SSO)', false, false, true], ['Multi-factor authentication', true, true, true], ['Cloud deployment', true, true, true], ['VPC deployment', false, false, true], ['On-prem deployment', false, false, 'Add-on']] },
  { group: 'Annotation', items: [['Images', true, true, true], ['Video', true, true, true], ['Audio', false, true, true], ['Documents', false, true, true], ['DICOM & NIfTI', false, 'Add-on', 'Add-on'], ['3D, LiDAR & point cloud', false, 'Add-on', 'Add-on'], ['Model prediction import', true, true, true], ['Promptable segmentation', true, true, true], ['Object tracking & interpolation', true, true, true], ['Data agents', false, true, true], ['Customisable review workflows', true, true, true], ['Consensus workflows', false, true, true], ['Role-based access controls', false, true, true], ['Annotator performance dashboard', false, true, true], ['Advanced & custom analytics', false, false, true]] },
  { group: 'Index · Data curation', items: [['Data volume', 'Up to 500k', 'Up to 100m', '1bn+'], ['Dataset curation, querying & filtering', true, true, true], ['Multimodal search', true, true, true], ['Outlier detection', false, true, true], ['Duplicate detection', true, true, true], ['Dashboards & analytics', false, true, true], ['Custom metadata schema', false, 'Add-on', true], ['Custom embeddings', false, false, 'Add-on']] },
  { group: 'Active · Model analytics', items: [['Data volume', 'Up to 50k', 'Up to 1m', 'Up to 10m'], ['Label validation & error detection', false, true, true], ['Model evaluation & comparison', false, true, true], ['Active learning pipelines', false, true, true], ['Custom acquisition functions', false, false, 'Add-on']] },
  { group: 'Support', items: [['Email support', true, true, true], ['Onboarding support', false, true, true], ['Solutions architect', false, false, 'Add-on'], ['Custom MSA & SLA', false, false, true]] },
];
const cell = (c: Cell) => c === true ? <Check size={18} className="mx-auto" /> : c === false ? <Minus size={18} className="mx-auto text-line" /> : <span className="text-sm">{c}</span>;

export default async function Pricing() {
  const { data: { user } } = await supabaseServer().then((s) => s.auth.getUser()).catch(() => ({ data: { user: null } }));
  return (
    <>
      <section className="gutter pt-6">
        <div className="rounded-card bg-surface px-6 py-20 text-center sm:py-28">
          <h1 className="h-display">Pricing</h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl">The multimodal data layer for AI teams — priced to grow from prototype to production at any scale, for any use case.</p>
          <p className="mt-4 text-sm text-muted">Rated 4.8/5 by teams using VisionVault</p>
        </div>
      </section>
      <section className="gutter grid gap-5 py-8 md:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.id} className={`flex flex-col rounded-card border p-8 ${p.popular ? 'border-ink bg-white shadow-xl' : 'border-line bg-white'}`}>
            <div className="flex items-center justify-between"><h2 className="text-3xl font-normal tracking-tight">{p.name}</h2>{p.popular && <span className="rounded-full bg-lime px-3 py-1 text-xs">Most popular</span>}</div>
            <p className="mt-4"><span className="text-6xl font-light tracking-tight">${p.price}</span><span className="text-muted"> / month</span></p>
            <p className="mt-4 min-h-[3.5rem] text-muted">{p.blurb}</p>
            <a href={checkoutUrl(p.id, user)} className={`mt-6 ${p.popular ? 'btn-lime' : 'btn-ghost'}`}>{p.id === 'enterprise' ? 'Upgrade to Enterprise' : 'Get started'}</a>
            <p className="mb-3 mt-8 font-mono text-xs uppercase tracking-widest text-muted">What&apos;s included?</p>
            <ul className="space-y-2.5">{p.features.map((f) => <li key={f} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0" />{f}</li>)}</ul>
            <p className="mt-6 border-t border-line pt-4 text-sm text-muted">{p.credits.toLocaleString()} AI credits / month · {(p.storageMb / 1024).toFixed(0)} GB storage</p>
          </div>))}
      </section>
      <section className="gutter py-16">
        <h2 className="h-section mb-10">Compare our plans</h2>
        <div className="overflow-x-auto rounded-card border border-line bg-white">
          <table className="w-full min-w-[720px] text-left">
            <thead className="sticky top-0 bg-white"><tr className="border-b border-line"><th className="p-5" />{PLANS.map((p) => <th key={p.id} className="p-5 text-center"><p className="text-xl font-normal">{p.name}</p><a href={checkoutUrl(p.id, user)} className="text-sm underline">Get started</a></th>)}</tr></thead>
            <tbody>{rows.map((g) => (<>
              <tr key={g.group} className="bg-surface"><td colSpan={4} className="p-4 font-mono text-xs uppercase tracking-widest">{g.group}</td></tr>
              {g.items.map(([n, a, b, c]) => <tr key={g.group + n} className="border-b border-line/70"><td className="p-4">{n}</td>{[a, b, c].map((v, i) => <td key={i} className="p-4 text-center">{cell(v)}</td>)}</tr>)}</>))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted">Need something custom? <Link href="/contact-us" className="underline">Talk to sales</Link>. Prices shown are in USD, billed monthly.</p>
      </section>
      <Quote text="VisionVault brought together scalability, video-native annotation, clear label visibility and the flexibility to support other modalities in one cohesive platform." name="Nadia Okafor" role="Founder & Head of AI" />
      <CtaBand title="Get the data right." />
    </>
  );
}
