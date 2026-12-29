import JsonLd from '@/components/JsonLd';
import TechSection from '@/components/TechSection';
import { pageMetadata } from '@/lib/seo';
import { techJsonLd } from '@/lib/structured-data';

export const metadata = pageMetadata('tech', 'en');

export default function TechPage() {
  return (
    <>
      <JsonLd data={techJsonLd('en')} />
      <TechSection />
    </>
  );
}
