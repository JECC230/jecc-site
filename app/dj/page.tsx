import JsonLd from '@/components/JsonLd';
import MusicSection from '@/components/MusicSection';
import { pageMetadata } from '@/lib/seo';
import { djJsonLd } from '@/lib/structured-data';

export const metadata = pageMetadata('dj');

export default function DjPage() {
  return (
    <>
      <JsonLd data={djJsonLd()} />
      <MusicSection />
    </>
  );
}
