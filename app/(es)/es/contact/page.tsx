import ContactSection from '@/components/ContactSection';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('contact', 'es');

export default function ContactPage() {
  return <ContactSection />;
}
