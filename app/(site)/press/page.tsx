import PageHero from '@/components/PageHero';
import { CtaBand } from '@/components/ui';
export const metadata = { title: 'Press' };
const items = [['Dec 2026', 'VisionVault launches VisionVault Labs for Physical AI research'], ['Oct 2026', 'VisionVault surpasses 300 customer teams'], ['Aug 2026', 'New data agents bring natural-language search to visual datasets'], ['May 2026', 'VisionVault achieves SOC 2-aligned controls and HIPAA-ready workflows']];
export default function Press() {
  return (<><PageHero eyebrow="Press" title="VisionVault in the news" sub="Announcements, coverage and brand resources. Media enquiries: press@visionvault.ai" />
    <section className="gutter py-12"><div className="divide-y divide-line rounded-card border border-line bg-white">{items.map(([d, t]) => <div key={t} className="flex flex-wrap gap-6 p-6"><span className="w-24 font-mono text-sm text-muted">{d}</span><span className="text-xl">{t}</span></div>)}</div></section><CtaBand /></>);
}
