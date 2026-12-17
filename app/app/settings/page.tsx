'use client';
import { useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
export default function Settings() {
  const sb = supabaseBrowser(); const [name, setName] = useState(''); const [org, setOrg] = useState(''); const [email, setEmail] = useState(''); const [msg, setMsg] = useState(''); const [pw, setPw] = useState('');
  useEffect(() => { (async () => { const { data: { user } } = await sb.auth.getUser(); setEmail(user?.email ?? ''); const { data } = await sb.from('profiles').select('full_name,org_name').eq('id', user!.id).maybeSingle(); setName(data?.full_name ?? ''); setOrg(data?.org_name ?? ''); })(); }, [sb]);
  async function save(e: React.FormEvent) { e.preventDefault(); const { data: { user } } = await sb.auth.getUser(); const { error } = await sb.from('profiles').update({ full_name: name, org_name: org }).eq('id', user!.id); setMsg(error ? error.message : 'Profile saved.'); }
  async function changePw(e: React.FormEvent) { e.preventDefault(); if (pw.length < 8) return setMsg('Password must be at least 8 characters.'); const { error } = await sb.auth.updateUser({ password: pw }); setMsg(error ? error.message : 'Password updated.'); setPw(''); }
  return (
    <div className="mx-auto max-w-2xl space-y-6"><h1 className="text-4xl">Settings</h1>
      <form onSubmit={save} className="card grid gap-3 p-6"><h2 className="text-xl font-normal">Profile</h2><input value={email} disabled className="input opacity-60" /><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="input" /><input value={org} onChange={(e) => setOrg(e.target.value)} placeholder="Organisation" className="input" /><button className="btn-dark justify-self-start">Save profile</button></form>
      <form onSubmit={changePw} className="card grid gap-3 p-6"><h2 className="text-xl font-normal">Password</h2><input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="New password" className="input" autoComplete="new-password" /><button className="btn-dark justify-self-start">Update password</button></form>
      {msg && <p className="rounded-lg bg-surface p-3 text-sm">{msg}</p>}
    </div>
  );
}
