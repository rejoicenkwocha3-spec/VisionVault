import Link from 'next/link';
export default function Logo({ h = 56 }: { h?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <Link href="/" aria-label="VisionVault home" className="block shrink-0"><img src="/logo.jpg" alt="VisionVault" style={{ height: h }} className="w-auto mix-blend-multiply" /></Link>;
}
