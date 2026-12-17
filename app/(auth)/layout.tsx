import Link from 'next/link';
import Logo from '@/components/Logo';
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-14">
        <Logo h={56} />
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">{children}</div>
        <Link href="/" className="text-sm text-muted hover:underline">← Back to website</Link>
      </div>
      <div className="relative hidden overflow-hidden bg-plum text-white lg:flex lg:flex-col lg:justify-end lg:p-14">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(#a6e40e 1.2px, transparent 1.6px)', backgroundSize: '14px 14px', maskImage: 'radial-gradient(70% 60% at 70% 30%, #000, transparent)' }} />
        <p className="relative text-4xl font-light leading-tight tracking-tight">Train and run AI on the right data.</p>
        <p className="relative mt-4 text-white/70">Annotate, curate and evaluate your visual data in one workspace.</p>
      </div>
    </div>
  );
}
