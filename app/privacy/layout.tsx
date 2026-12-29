import { pageMetadata } from '@/lib/seo';

// The page itself is a client component, which can't export metadata.
export const metadata = pageMetadata('privacy');

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
