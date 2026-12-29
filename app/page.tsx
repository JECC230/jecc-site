import Hero from '@/components/Hero';
import HubCategories from '@/components/HubCategories';
import MiniBio from '@/components/MiniBio';
import LatestVideos from '@/components/LatestVideos';
import ExploreGrid from '@/components/ExploreGrid';
import StatsStrip from '@/components/StatsStrip';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { hubJsonLd } from '@/lib/structured-data';

export const metadata = pageMetadata('hub');

export default function Home() {
  return (
    <>
      <JsonLd data={hubJsonLd()} />
      <Hero />
      <HubCategories />
      <ExploreGrid />
      <LatestVideos />
      <MiniBio />
      <StatsStrip />
    </>
  );
}
