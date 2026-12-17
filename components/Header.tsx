'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { ANNOUNCE, MEGA } from '@/lib/site';

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [banner, setBanner] = useState(true);
  const items = ['Platform', 'Solutions', 'Customers', 'Pricing', 'Resources'];
  return (
    <header className="sticky top-0 z-50" onMouseLeave={() => setOpen(null)}>
      {banner && (
        <div className="relative bg-[#1a1a1a] px-10 py-3 text-center text-[13px] text-white sm:text-[15px]">
          {ANNOUNCE.text} <Link href={ANNOUNCE.href} className="underline underline-offset-2">{ANNOUNCE.cta}</Link>
          <button aria-label="Dismiss" onClick={() => setBanner(false)} className="absolute right-4 top-1/2 -translate-y-1/2"><X size={18} /></button>
        </div>
      )}
      <div className="frame bg-page/95 backdrop-blur border-b border-line">
        <div className="flex h-[68px] items-center justify-between gutter">
          <div className="flex items-center gap-10">
            <Logo h={50} />
            <nav className="hidden items-center gap-1 lg:flex">
              {items.map((it) => MEGA[it] ? (
                <button key={it} onMouseEnter={() => setOpen(it)} onClick={() => setOpen(open === it ? null : it)}
                  className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[17px] hover:bg-black/5 ${open === it ? 'bg-black/5' : ''}`}>{it}<ChevronDown size={16} /></button>
              ) : (
                <Link key={it} href={`/${it.toLowerCase()}`} onMouseEnter={() => setOpen(null)} className="rounded-lg px-3.5 py-2 text-[17px] hover:bg-black/5">{it}</Link>
              ))}
            </nav>
          </div>
          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/login" className="px-3 py-2 text-[17px] hover:underline">Sign in</Link>
            <Link href="/book-demo" className="btn-ghost !py-2.5 text-[17px]">Book demo</Link>
            <Link href="/signup" className="btn-lime !py-2.5 text-[17px]">Get started</Link>
          </div>
          <button className="lg:hidden" aria-label="Menu" onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <div className="absolute left-0 right-0 top-full hidden border-b border-line bg-page shadow-xl lg:block">
            <div className="frame gutter grid gap-8 py-8" style={{ gridTemplateColumns: `repeat(${MEGA[open].length}, minmax(0,1fr))` }}>
              {MEGA[open].map((g) => (
                <div key={g.title}>
                  <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">{g.title}</p>
                  <ul className="space-y-1">
                    {g.links.map((l) => (
                      <li key={l.href}><Link onClick={() => setOpen(null)} href={l.href} className="block rounded-lg px-3 py-2 hover:bg-black/5">
                        <span className="text-[16px]">{l.label}</span>{l.desc && <span className="block text-sm text-muted">{l.desc}</span>}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
        {mobile && (
          <div className="max-h-[75vh] overflow-y-auto border-t border-line bg-page px-5 pb-6 lg:hidden">
            {['Platform', 'Solutions', 'Resources'].map((k) => (
              <details key={k} className="border-b border-line py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg">{k}<ChevronDown size={18} /></summary>
                <div className="mt-3 space-y-4">{MEGA[k].map((g) => (
                  <div key={g.title}><p className="font-mono text-xs uppercase tracking-widest text-muted">{g.title}</p>
                    {g.links.map((l) => <Link key={l.href} href={l.href} onClick={() => setMobile(false)} className="block py-1.5">{l.label}</Link>)}</div>))}</div>
              </details>
            ))}
            <Link href="/customers" onClick={() => setMobile(false)} className="block border-b border-line py-3 text-lg">Customers</Link>
            <Link href="/pricing" onClick={() => setMobile(false)} className="block border-b border-line py-3 text-lg">Pricing</Link>
            <div className="mt-5 grid gap-3"><Link href="/login" className="btn-ghost">Sign in</Link><Link href="/signup" className="btn-ghost">Explore</Link><Link href="/book-demo" className="btn-lime">Book demo</Link></div>
          </div>
        )}
      </div>
    </header>
  );
}
