import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
export const metadata = { title: 'Contact us' };
export default function Contact() {
  return (<><PageHero eyebrow="Contact" title="Talk to the VisionVault team" sub="Questions about plans, security or a custom deployment? We usually reply within one business day." />
    <section className="gutter py-12"><div className="mx-auto max-w-3xl"><LeadForm kind="contact" cta="Send message" /></div></section></>);
}
