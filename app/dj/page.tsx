import type { Metadata } from 'next';
import MusicSection from '@/components/MusicSection';

export const metadata: Metadata = {
  title: 'JECC — DJ & Producer | Press Kit, Events & Booking',
  description:
    'Official press kit of JECC, DJ and producer from Chihuahua, MX: upcoming and past events, biography, discography, press photos, technical rider and booking.',
  alternates: { canonical: '/dj/' },
};

export default function DjPage() {
  return <MusicSection />;
}
