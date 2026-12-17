'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';

type Mode = 'login' | 'signup' | 'forgot' | 'reset';
const copy: Record<Mode, { title: string; cta: string }> = {
  login: { title: 'Welcome back', cta: 'Log in' }, signup: { title: 'Create your account', cta: 'Create account' },
  forgot: { title: 'Reset your password', cta: 'Send reset link' }, reset: { title: 'Choose a new password', cta: 'Update password' },
};
export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(''); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); setMsg(''); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get('email') ?? ''); const password = String(f.get('password') ?? '');
    const sb = supabaseBrowser(); const origin = window.location.origin;
    try {
      if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.replace(sp.get('next') || '/app'); router.refresh();
      } else if (mode === 'signup') {
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get('name') ?? '') }, emailRedirectTo: `${origin}/auth/callback?next=/app/billing` } });
        if (error) throw error;
        if (data.session) { router.replace(sp.get('plan') ? '/app/billing' : '/app'); router.refresh(); } else setMsg('Check your inbox to confirm your email, then log in.');
      } else if (mode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setMsg('If that email has an account, a reset link is on its way.');
      } else {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        router.replace('/app'); router.refresh();
      }
    } catch (x) { setErr(x instanceof Error ? x.message : 'Something went wrong.'); } finally { setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="grid gap-4">
      <h1 className="text-4xl font-light tracking-tight">{copy[mode].title}</h1>
      {mode === 'signup' && <input name="name" required placeholder="Full name" className="input" autoComplete="name" />}
      {mode !== 'reset' && <input name="email" type="email" required placeholder="Email" className="input" autoComplete="email" />}
      {mode !== 'forgot' && <input name="password" type="password" required minLength={8} placeholder={mode === 'reset' ? 'New password' : 'Password (8+ characters)'} className="input" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />}
      <button className="btn-lime" disabled={busy}>{busy ? 'Please wait…' : copy[mode].cta}</button>
      {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{err}</p>}
      {msg && <p className="rounded-lg bg-green-50 p-3 text-sm text-green-800">{msg}</p>}
      <div className="flex flex-wrap justify-between gap-2 text-sm text-muted">
        {mode === 'login' && <><Link href="/signup" className="underline">Create an account</Link><Link href="/forgot-password" className="underline">Forgot password?</Link></>}
        {mode === 'signup' && <Link href="/login" className="underline">Already have an account? Log in</Link>}
        {mode === 'forgot' && <Link href="/login" className="underline">Back to log in</Link>}
      </div>
    </form>
  );
}
