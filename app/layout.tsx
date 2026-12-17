import type { Metadata } from 'next';
import '@fontsource/dm-sans/300.css'; import '@fontsource/dm-sans/400.css'; import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-mono/400.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'VisionVault — Train and run AI on the right data', template: '%s | VisionVault' },
  description: 'The data infrastructure layer for visual AI teams: annotate, curate, evaluate and manage multimodal data in one platform.',
  icons: { icon: '/logo.jpg' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
