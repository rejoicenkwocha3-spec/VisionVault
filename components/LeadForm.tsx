'use client';
import { useState } from 'react';
export default function LeadForm({ kind, cta, extra = false }: { kind: 'demo' | 'contact'; cta: string; extra?: boolean }) {
  const [s, setS] = useState<'idle' | 'busy' | 'ok' | 'err'>('idle');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setS('busy');
    const body = Object.fromEntries(new FormData(e.currentTarget)); 
    const r = await fetch('/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind, ...body }) });
    setS(r.ok ? 'ok' : 'err');
  }
  if (s === 'ok') return <div className="card p-10 text-center"><h3 className="text-3xl font-light">Thank you</h3><p className="mt-3 text-muted">We have your request and will reply within one business day.</p></div>;
  return (
    <form onSubmit={submit} className="card grid gap-4 p-6 sm:p-10">
      <div className="grid gap-4 sm:grid-cols-2"><input required name="name" placeholder="Full name" className="input" /><input required type="email" name="email" placeholder="Work email" className="input" /></div>
      <input name="company" placeholder="Company" className="input" />
      {extra && <select name="interest" className="input"><option>Annotation & labeling</option><option>Curation</option><option>Model evaluation</option><option>Data-as-a-service</option></select>}
      <textarea name="message" rows={4} placeholder="How can we help?" className="input" />
      <button className="btn-lime" disabled={s === 'busy'}>{s === 'busy' ? 'Sending…' : cta}</button>
      {s === 'err' && <p className="text-sm text-red-700">Could not send — please try again or email us directly.</p>}
    </form>
  );
}
