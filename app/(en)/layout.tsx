import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import { SITE_URL } from '@/lib/seo';

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
