import Link from 'next/link';
import React from 'react';

export const Frame = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => <div className={`frame ${className}`}>{children}</div>;
export const Btn = ({ href, kind = 'ghost', children }: { href: string; kind?: 'ghost' | 'lime' | 'dark'; children: React.ReactNode }) =>
  <Link href={href} className={kind === 'lime' ? 'btn-lime' : kind === 'dark' ? 'btn-dark' : 'btn-ghost'}>{children}</Link>;
export const Eyebrow = ({ children }: { children: React.ReactNode }) => <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">{children}</p>;

export function CtaBand({ title = 'Get the data right', sub = '300+ of the best AI teams in the world use VisionVault. Join them.' }: { title?: string; sub?: string }) {
  return (
    <section className="gutter py-6">
      <div className="relative overflow-hidden rounded-card px-6 py-24 text-center sm:py-36" style={{ background: 'linear-gradient(180deg,#eef3f6 0%,#ece9e4 55%,#e7e2db 100%)' }}>
        <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#b9bdb7 1px, transparent 1.4px)', backgroundSize: '9px 9px', maskImage: 'linear-gradient(#000,transparent 70%)' }} />
        <h2 className="relative h-display">{title}</h2>
        <p className="relative mx-auto mt-6 max-w-xl text-xl text-ink/80">{sub}</p>
        <div className="relative mt-10 flex flex-wrap justify-center gap-3"><Btn href="/signup">Explore product</Btn><Btn href="/book-demo" kind="lime">Book a demo</Btn></div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="gutter py-16 sm:py-24">
      <h2 className="h-section mb-10 text-center">Frequently asked questions</h2>
      <div className="mx-auto max-w-3xl divide-y divide-line border-y border-line">
        {items.map((f) => (
          <details key={f.q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl">{f.q}<span className="text-2xl transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-muted">{f.a}</p></details>
        ))}
      </div>
    </section>
  );
}

export function Quote({ text, name, role, dark = false }: { text: string; name: string; role: string; dark?: boolean }) {
  return (
    <section className="gutter py-6">
      <div className={`rounded-card px-6 py-16 text-center sm:px-16 sm:py-24 ${dark ? 'bg-plum text-white' : 'bg-surface'}`}>
        <p className="mx-auto max-w-4xl text-2xl font-light leading-snug tracking-tight sm:text-4xl">“ {text} ”</p>
        <p className="mt-8 text-lg">{name}</p><p className={dark ? 'text-white/60' : 'text-muted'}>{role}</p>
      </div>
    </section>
  );
}
