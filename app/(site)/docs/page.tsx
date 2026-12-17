import Link from 'next/link';
import PageHero from '@/components/PageHero';
export const metadata = { title: 'Documentation' };
const sections = [['Quickstart', 'Create a dataset, upload images and label your first batch.'], ['Datasets & assets', 'Upload, tag and search your files.'], ['Projects & ontologies', 'Define classes and run annotation tasks.'], ['Evaluation', 'Compare model outputs with pairwise feedback.'], ['Data agents', 'Query datasets in plain language.'], ['Billing & credits', 'Plans, limits and usage.']];
export default function Docs() {
  return (<><PageHero eyebrow="Documentation" title="Build with VisionVault" sub="Guides for every part of the product."><div className="mt-8"><Link href="/signup" className="btn-lime">Open the app</Link></div></PageHero>
    <section className="gutter grid gap-5 py-12 md:grid-cols-3">{sections.map(([t, d]) => <div key={t} className="card p-7"><h2 className="text-2xl font-normal tracking-tight">{t}</h2><p className="mt-3 text-muted">{d}</p></div>)}</section></>);
}
