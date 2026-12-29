import AutoSection from '@/components/AutoSection';
import { AUTO_VIDEOS } from '@/lib/auto-videos';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('car', 'en');

export default function CarPage() {
  return <AutoSection videos={AUTO_VIDEOS} />;
}
