import PageHero from '@/components/PageHero';
import { CtaBand } from '@/components/ui';
export const metadata = { title: 'Careers' };
const roles = [['Senior Full-Stack Engineer', 'Engineering', 'Remote · EU/US'], ['Computer Vision Engineer', 'Research', 'London / Remote'], ['Product Designer', 'Design', 'Remote'], ['Solutions Architect', 'Go-to-market', 'New York'], ['Customer Success Manager', 'Go-to-market', 'Remote']];
export default function Careers() {
  return (<><PageHero eyebrow="Careers" title="Build the data layer for visual AI" sub="Small teams, hard problems, real customers. Join us across engineering, product and go-to-market." />
    <section className="gutter py-12"><div className="divide-y divide-line rounded-card border border-line bg-white">{roles.map(([t, d, l]) => <a key={t} href={`mailto:careers@visionvault.ai?subject=${encodeURIComponent(t)}`} className="flex flex-wrap items-center justify-between gap-2 p-6 hover:bg-surface"><span className="text-xl">{t}</span><span className="text-muted">{d} · {l}</span></a>)}</div></section><CtaBand /></>);
}
