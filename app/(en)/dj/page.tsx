import JsonLd from '@/components/JsonLd';
import MusicSection from '@/components/MusicSection';
import { pageMetadata } from '@/lib/seo';
import { djJsonLd } from '@/lib/structured-data';

export const metadata = pageMetadata('dj', 'en');

export default function DjPage() {
  return (
    <>
      <JsonLd data={djJsonLd('en')} />
      <MusicSection />
    </>
  );
}
