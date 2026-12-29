import PrivacySection from '@/components/PrivacySection';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('privacy', 'en');

export default function PrivacyPage() {
  return <PrivacySection />;
}
