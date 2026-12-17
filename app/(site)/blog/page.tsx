import Link from 'next/link';
import PageHero from '@/components/PageHero';
import NewsletterForm from '@/components/NewsletterForm';
export const metadata = { title: 'Blog' };
const posts = [['Guide', 'How to build a labeling ontology that survives contact with production', '9 min'], ['Research', 'Curation beats volume: lessons from a 40% smaller training set', '7 min'], ['Product', 'Introducing data agents: ask your dataset a question', '4 min'], ['Guide', 'Pairwise vs rubric evaluation: when to use which', '8 min'], ['Industry', 'What world models need from their data infrastructure', '6 min'], ['Engineering', 'Streaming long video to the browser without dropping frames', '10 min']];
export default function Blog() {
  return (<><PageHero eyebrow="Blog" title="Ideas for teams building visual AI" sub="Guides, research notes and product updates from the VisionVault team." />
    <section className="gutter grid gap-6 py-12 md:grid-cols-3">{posts.map(([c, t, m], i) => <article key={t} className={`flex min-h-[300px] flex-col justify-between rounded-card p-7 ${i % 3 === 0 ? 'bg-surface' : i % 3 === 1 ? 'bg-mist' : 'bg-[#e6e1d9]'}`}><p className="font-mono text-xs uppercase tracking-widest text-muted">{c} · {m}</p><h2 className="text-2xl font-normal tracking-tight">{t}</h2></article>)}</section>
    <section className="gutter pb-16"><div className="mx-auto max-w-xl"><NewsletterForm /></div></section></>);
}
