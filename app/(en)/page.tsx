import HomePage from '@/components/HomePage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('hub', 'en');

export default function Home() {
  return <HomePage lang="en" />;
}
