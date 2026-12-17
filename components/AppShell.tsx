'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Bell, Bot, CreditCard, Database, FolderKanban, Gauge, Layers, ListChecks, Menu, Settings, X } from 'lucide-react';
import Logo from './Logo';

const nav = [
  { href: '/app', label: 'Dashboard', icon: Gauge }, { href: '/app/datasets', label: 'Datasets', icon: Database },
  { href: '/app/projects', label: 'Projects', icon: FolderKanban }, { href: '/app/curate', label: 'Curate', icon: Layers },
  { href: '/app/evaluate', label: 'Evaluate', icon: ListChecks }, { href: '/app/agent', label: 'Data agent', icon: Bot },
  { href: '/app/billing', label: 'Billing', icon: CreditCard }, { href: '/app/settings', label: 'Settings', icon: Settings },
];
type Note = { id: string; title: string; body: string | null; read: boolean };
export default function AppShell({ children, email, plan, used, limit, notes }: { children: React.ReactNode; email: string; plan: string; used: number; limit: number; notes: Note[] }) {
  const path = usePathname(); const [open, setOpen] = useState(false); const [bell, setBell] = useState(false);
  const pct = Math.min(100, Math.round((used / Math.max(1, limit)) * 100)); const unread = notes.filter((n) => !n.read).length;
  const side = (
    <div className="flex h-full flex-col">
      <div className="px-4 py-4"><Logo h={48} /></div>
      <nav className="flex-1 space-y-1 px-3">{nav.map((n) => { const on = n.href === '/app' ? path === '/app' : path.startsWith(n.href); return (
        <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] ${on ? 'bg-ink text-white' : 'hover:bg-black/5'}`}><n.icon size={18} />{n.label}</Link>); })}</nav>
      <div className="m-3 rounded-2xl bg-surface p-4 text-sm"><p className="flex justify-between"><span className="capitalize">{plan} plan</span><span>{used}/{limit}</span></p><div className="mt-2 h-1.5 rounded bg-black/10"><div className="h-full rounded bg-lime" style={{ width: `${pct}%` }} /></div><p className="mt-2 text-xs text-muted">AI credits used</p></div>
    </div>
  );
  return (
    <div className="min-h-screen bg-page lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="sticky top-0 hidden h-screen border-r border-line lg:block">{side}</aside>
      {open && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setOpen(false)}><aside className="h-full w-[260px] bg-page" onClick={(e) => e.stopPropagation()}>{side}</aside></div>}
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-page/90 px-4 backdrop-blur sm:px-8">
          <button className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          <span className="hidden text-sm text-muted lg:block">{email}</span>
          <div className="relative flex items-center gap-3">
            <button aria-label="Notifications" onClick={() => setBell(!bell)} className="relative rounded-lg p-2 hover:bg-black/5"><Bell size={19} />{unread > 0 && <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-lime ring-2 ring-page" />}</button>
            {bell && <div className="absolute right-0 top-12 w-80 rounded-2xl border border-line bg-white p-3 shadow-xl">{notes.length === 0 ? <p className="p-3 text-sm text-muted">No notifications yet.</p> : notes.map((n) => <div key={n.id} className="rounded-lg p-3 hover:bg-surface"><p className="text-sm font-medium">{n.title}</p>{n.body && <p className="text-sm text-muted">{n.body}</p>}</div>)}</div>}
            <form action="/auth/signout" method="post"><button className="btn-ghost !py-2 text-sm">Log out</button></form>
          </div>
        </header>
        <main className="p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
