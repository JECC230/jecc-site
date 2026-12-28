import Hero from '@/components/Hero';
import HubCategories from '@/components/HubCategories';
import MiniBio from '@/components/MiniBio';
import LatestVideos from '@/components/LatestVideos';
import ExploreGrid from '@/components/ExploreGrid';
import StatsStrip from '@/components/StatsStrip';

export default function Home() {
  return (
    <>
      <Hero />
      <HubCategories />
      <ExploreGrid />
      <LatestVideos />
      <MiniBio />
      <StatsStrip />
    </>
  );
}
