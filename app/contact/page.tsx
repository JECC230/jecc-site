import ContactSection from '@/components/ContactSection';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('contact');

export default function ContactPage() {
  return <ContactSection />;
}
