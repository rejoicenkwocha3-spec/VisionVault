export default function PageHero({ eyebrow, title, sub, children }: { eyebrow?: string; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="gutter pt-6"><div className="rounded-card bg-surface px-6 py-20 text-center sm:py-28">
      {eyebrow && <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-muted">{eyebrow}</p>}
      <h1 className="h-section mx-auto max-w-4xl">{title}</h1>
      {sub && <p className="mx-auto mt-6 max-w-2xl text-xl">{sub}</p>}{children}
    </div></section>
  );
}
