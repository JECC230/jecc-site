import Hero from '@/components/Hero';
import HubCategories from '@/components/HubCategories';
import MiniBio from '@/components/MiniBio';
import LatestVideos from '@/components/LatestVideos';
import ExploreGrid from '@/components/ExploreGrid';
import StatsStrip from '@/components/StatsStrip';
import JsonLd from '@/components/JsonLd';
import type { Lang } from '@/lib/i18n';
import { hubJsonLd } from '@/lib/structured-data';

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd data={hubJsonLd(lang)} />
      <Hero />
      <HubCategories />
      <ExploreGrid />
      <LatestVideos />
      <MiniBio />
      <StatsStrip />
    </>
  );
}
