'use client';

import { LATEST_VIDEOS } from '@/lib/videos';
import { useLanguage } from '@/app/providers';
import SectionHeading from './ui/SectionHeading';
import VideoGallery from './VideoGallery';

// Hub section: the newest uploads from the three channels.
export default function LatestVideos() {
  const { t } = useLanguage();
  if (LATEST_VIDEOS.length === 0) return null;

  return (
    <section id="latest" className="section-shell">
      <SectionHeading kicker={t.latest.kicker} title={t.latest.title} intro={t.latest.intro} />
      <VideoGallery videos={LATEST_VIDEOS} filters={['all', 'music', 'auto', 'sneakers']} />
    </section>
  );
}
