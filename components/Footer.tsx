import Link from 'next/link';
import Logo from './Logo';
import { FOOTER } from '@/lib/site';
import NewsletterForm from './NewsletterForm';

export default function Footer() {
  return (
    <footer className="frame border-t border-line bg-page">
      <div className="gutter py-16">
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {FOOTER.filter((g) => !['Physical AI'].includes(g.title) || true).map((g, i) => (
            <div key={g.title + i}>
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">{g.title}</p>
              <ul className="space-y-2.5">{g.links.map((l) => <li key={l.href}><Link href={l.href} className="text-[15px] hover:underline">{l.label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="mt-16 grid gap-10 border-t border-line pt-10 lg:grid-cols-2">
          <div><Logo h={56} /><p className="mt-4 max-w-sm text-muted">300+ AI teams use VisionVault to annotate, curate and manage their visual AI data.</p></div>
          <NewsletterForm />
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <p>© 2026 VisionVault. All rights reserved.</p>
          <div className="flex gap-5"><Link href="/terms" className="hover:underline">Terms of Service</Link><Link href="/privacy" className="hover:underline">Privacy Policy</Link></div>
        </div>
      </div>
    </footer>
  );
}
