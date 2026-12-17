'use client';
import { useState } from 'react';
export default function NewsletterForm() {
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'err'>('idle');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState('busy');
    const f = new FormData(e.currentTarget);
    const r = await fetch('/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind: 'newsletter', email: f.get('email') }) });
    setState(r.ok ? 'ok' : 'err');
  }
  return (
    <form onSubmit={submit}>
      <h3 className="text-2xl font-normal tracking-tight">Subscribe to our newsletter</h3>
      <p className="mt-1 text-muted">The latest in visual-AI research and product news, straight to your inbox.</p>
      <div className="mt-4 flex gap-2"><input name="email" type="email" required placeholder="you@company.com" className="input" /><button className="btn-dark" disabled={state === 'busy'}>Subscribe</button></div>
      <label className="mt-3 flex gap-2 text-xs text-muted"><input type="checkbox" required className="mt-0.5" />I consent to receive marketing emails from VisionVault about product updates. I can unsubscribe at any time.</label>
      {state === 'ok' && <p className="mt-2 text-sm text-green-700">Thanks — you're on the list.</p>}
      {state === 'err' && <p className="mt-2 text-sm text-red-700">Something went wrong. Please try again.</p>}
    </form>
  );
}
