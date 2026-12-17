import PageHero from '@/components/PageHero';
import { CtaBand } from '@/components/ui';
export const metadata = { title: 'Webinars' };
export default function Webinars() {
  return (<><PageHero eyebrow="Webinars" title="Learn from practitioners" sub="Live sessions and recordings on curation, labeling operations and model evaluation." />
    <section className="gutter grid gap-6 py-12 md:grid-cols-2">{[['Upcoming', 'Evaluating generative models with pairwise human feedback'], ['On demand', 'Curating fleet data for autonomous driving'], ['On demand', 'Scaling a labeling team without losing quality'], ['On demand', 'From teleoperation to policy: data for humanoids']].map(([s, t]) => <div key={t} className="rounded-card bg-surface p-8"><span className={`rounded-full px-3 py-1 text-xs ${s === 'Upcoming' ? 'bg-lime' : 'bg-white'}`}>{s}</span><h2 className="mt-8 text-3xl font-light tracking-tight">{t}</h2></div>)}</section><CtaBand /></>);
}
