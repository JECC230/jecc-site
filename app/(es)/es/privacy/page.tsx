import PrivacySection from '@/components/PrivacySection';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('privacy', 'es');

export default function PrivacyPage() {
  return <PrivacySection />;
}
