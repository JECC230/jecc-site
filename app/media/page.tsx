import MediaGallery from '@/components/MediaGallery';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('media');

export default function MediaPage() {
  return <MediaGallery />;
}
