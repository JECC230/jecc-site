import HomePage from '@/components/HomePage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('hub', 'es');

export default function Home() {
  return <HomePage lang="es" />;
}
