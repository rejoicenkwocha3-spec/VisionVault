import PageHero from '@/components/PageHero';
export const metadata = { title: 'In-person events' };
export default function Events() {
  return (<><PageHero eyebrow="Events" title="Meet us in person" sub="Conferences, meetups and customer roundtables." />
    <section className="gutter py-12"><div className="divide-y divide-line rounded-card border border-line bg-white">{[['Mar 2027', 'Physical AI Summit', 'San Francisco'], ['May 2027', 'Computer Vision Conference', 'Nashville'], ['Jun 2027', 'Robotics Roundtable', 'London'], ['Sep 2027', 'Autonomy Day', 'Munich']].map(([d, t, l]) => <div key={t} className="flex flex-wrap items-center justify-between gap-3 p-6"><span className="w-28 font-mono text-sm text-muted">{d}</span><span className="flex-1 text-xl">{t}</span><span className="text-muted">{l}</span></div>)}</div></section></>);
}
