'use client';

import { useState } from 'react';
import { ArrowUpRight, Instagram, PauseCircle, Youtube } from 'lucide-react';
import { PORTRAITS, SETUP_GEAR, SNEAKER_VIDEOS } from '@/lib/data';
import { SOCIAL_PROFILES, VERIFIED_VIDEOS } from '@/lib/links';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import PhotoGallery from './PhotoGallery';
import VideoCard from './VideoCard';
import VideoModal from './VideoModal';
import { BTN_PRIMARY, BTN_SECONDARY, MUTED } from './dj/styles';
import GlassCard from './ui/GlassCard';
import SectionHeading from './ui/SectionHeading';

const thumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/hq720.jpg`;

export default function MediaGallery() {
  const { t, lang } = useLanguage();
  const [playing, setPlaying] = useState<{ id: string; title: string } | null>(null);

  return (
    <section id="media" className="section-shell">
      <SectionHeading as="h1" kicker={t.media.kicker} title={t.media.title} intro={t.media.intro} />

      <PhotoGallery id="style" title={t.media.styleTitle} intro={t.media.styleText} photos={PORTRAITS} captions={t.media.portraits} />

      <section id="sneakers" aria-labelledby="sneakers-title" className="mb-16 scroll-mt-28">
        <h3 id="sneakers-title" className="mb-4 text-lg font-semibold">
          {t.media.sneakersTitle}
        </h3>
        <GlassCard className="p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-2xl font-semibold tracking-tight">@vite_cours</p>
              <p className={cn('mt-2 leading-relaxed', MUTED)}>{t.media.sneakersText}</p>
              <p className="mt-4 flex items-start gap-2 text-sm font-medium">
                <PauseCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden />
                {t.media.sneakersPaused}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <a href={SOCIAL_PROFILES.instagramSneakers} target="_blank" rel="noreferrer noopener" className={BTN_PRIMARY}>
                <Instagram className="h-4 w-4" aria-hidden />
                Instagram
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
              <a href={SOCIAL_PROFILES.youtubeSneakers} target="_blank" rel="noreferrer noopener" className={BTN_SECONDARY}>
                <Youtube className="h-4 w-4" aria-hidden />
                YouTube
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-4 lg:gap-6">
            {SNEAKER_VIDEOS.map((video) => (
              <li key={video.id}>
                <VideoCard title={video.title} thumbnail={thumbnail(video.id)} aspect="aspect-square" onPlay={() => setPlaying(video)} />
              </li>
            ))}
          </ul>
        </GlassCard>
      </section>

      <section id="setup" aria-labelledby="setup-title" className="scroll-mt-28">
        <h3 id="setup-title" className="mb-4 text-lg font-semibold">
          {t.media.setupTitle}
        </h3>
        <GlassCard className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-2 md:items-center">
          <ul className="space-y-3">
            {SETUP_GEAR.map((gear) => (
              <li key={gear.en} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-glow" />
                <span className="text-zinc-700 dark:text-zinc-300">{gear[lang]}</span>
              </li>
            ))}
          </ul>
          <VideoCard
            title={t.media.gearReviewCaption}
            thumbnail={thumbnail(VERIFIED_VIDEOS.gearReview)}
            aspect="aspect-video"
            onPlay={() => setPlaying({ id: VERIFIED_VIDEOS.gearReview, title: t.media.gearReviewCaption })}
          />
        </GlassCard>
      </section>

      <VideoModal
        video={playing && { ...playing, url: `https://www.youtube.com/watch?v=${playing.id}`, kind: 'video' }}
        onClose={() => setPlaying(null)}
      />
    </section>
  );
}
