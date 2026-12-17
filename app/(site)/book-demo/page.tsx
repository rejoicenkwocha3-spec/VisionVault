import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
export const metadata = { title: 'Book a demo' };
export default function Demo() {
  return (<><PageHero eyebrow="Book a demo" title="See VisionVault on your own data" sub="A 30-minute walkthrough with an AI data expert, tailored to your modalities and use case." />
    <section className="gutter grid gap-10 py-12 lg:grid-cols-[1fr_1.2fr]"><ul className="space-y-5 text-lg">{['Live tour of annotation, curation and evaluation', 'Workflow design for your ontology and QA needs', 'Security, deployment and pricing answers'].map((t) => <li key={t} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-lime" />{t}</li>)}</ul><LeadForm kind="demo" cta="Request demo" extra /></section></>);
}
