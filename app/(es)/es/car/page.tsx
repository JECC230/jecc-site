import AutoSection from '@/components/AutoSection';
import { AUTO_VIDEOS } from '@/lib/auto-videos';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('car', 'es');

export default function CarPage() {
  return <AutoSection videos={AUTO_VIDEOS} />;
}
