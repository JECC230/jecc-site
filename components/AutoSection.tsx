'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Gauge, Play } from 'lucide-react';
import { CARS } from '@/lib/data';
import { SOCIAL_PROFILES } from '@/lib/links';
import type { Video } from '@/lib/videos';
import { useLanguage } from '@/app/providers';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import Badge from './ui/Badge';
import AutoGallery from './AutoGallery';
import InstagramCard from './InstagramCard';
import VideoGallery from './VideoGallery';
import VideoModal from './VideoModal';
import { cn } from '@/lib/utils';

// A paint chip. The ring keeps Pearl White visible on light backgrounds and
// Silverstone visible on dark ones.
function ColorSwatch({ hex, className }: { hex: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('inline-block shrink-0 rounded-full ring-1 ring-black/20 dark:ring-white/30', className)}
      style={{ backgroundColor: hex, boxShadow: 'inset 0 -2px 4px rgba(0,0,0,0.18)' }}
    />
  );
}

export default function AutoSection({ videos }: { videos: Video[] }) {
  const { t } = useLanguage();
  const [carId, setCarId] = useState(CARS[0].id);
  const [openCategory, setOpenCategory] = useState<string | null>(CARS[0].modCategories[0]?.id ?? null);

  const [playing, setPlaying] = useState<{ id: string; title: string } | null>(null);

  const car = CARS.find((c) => c.id === carId) ?? CARS[0];

  return (
    <section id="auto" className="section-shell">
      <SectionHeading kicker={t.auto.kicker} title={t.auto.title} intro={t.auto.intro} />

      <div className="mb-6 flex flex-wrap gap-2">
        {CARS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCarId(c.id)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
              carId === c.id
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-black'
                : 'glass-panel text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
            )}
          >
            <ColorSwatch hex={c.color.hex} className="h-3 w-3" />
            {c.year} · {c.engine}
          </button>
        ))}
      </div>

      <GlassCard className="mb-12 flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-zinc-900 text-white dark:bg-white dark:text-black">
          <Gauge className="h-7 w-7" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-xl font-semibold">
              {car.year} {car.name}
            </h3>
            <Badge className="gap-2">
              <ColorSwatch hex={car.color.hex} className="h-3 w-3" />
              {t.auto.colors[car.color.id]}
            </Badge>
          </div>
          <p className="mt-1 font-mono text-sm text-zinc-500 dark:text-zinc-400">
            {car.engine} · {car.trans}
          </p>
          {car.badges.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {car.badges.map((badgeId) => (
                <Badge key={badgeId} className="text-amber-700 dark:text-amber-glow">
                  {t.auto.badges[badgeId]}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </GlassCard>

      <div className="mb-16 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 text-lg font-semibold">{t.auto.buildSheetTitle}</h3>
          <div className="space-y-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {car.modCategories.map((group) => {
                const isOpen = openCategory === group.id;
                return (
                  <motion.div
                    key={`${car.id}-${group.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <GlassCard className="overflow-hidden rounded-2xl">
                      <button
                        type="button"
                        onClick={() => setOpenCategory(isOpen ? null : group.id)}
                        className="flex w-full items-center justify-between px-5 py-4 text-left"
                      >
                        <span className="font-medium">{t.auto.modCategories[group.id]}</span>
                        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden px-5 pb-4 pt-1 text-sm "
                          >
                            {group.modIds.map((modId) => (
                              <li key={modId} className="flex items-start gap-2 py-1 text-zinc-600 dark:text-zinc-400">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-glow" />
                                {t.auto.mods[modId]}
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold">{t.auto.mediaTitle}</h3>
          {/* Keyed by car so switching tabs cross-fades the whole set. */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="grid grid-cols-2 gap-4"
            >
              {car.videos.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setPlaying(video)}
                  aria-haspopup="dialog"
                  aria-label={`${t.auto.playVideo}: ${video.title}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-200 outline-none focus-visible:ring-2 focus-visible:ring-red-600 dark:bg-zinc-900 dark:focus-visible:ring-red-400"
                >
                  {/* The Short's own vertical frame; the player loads on click. Keep the
                      crop at the bottom: one frame has a house number near the top. */}
                  <img
                    src={`https://i.ytimg.com/vi/${video.id}/oar2.jpg`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full origin-bottom object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white">
                    <Play className="h-4 w-4 translate-x-px" fill="currentColor" aria-hidden />
                  </span>
                </button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AutoGallery />

      {videos.length > 0 && (
        <section id="videos" aria-labelledby="videos-title" className="mb-16 mt-16 scroll-mt-28">
          <h3 id="videos-title" className="text-lg font-semibold">
            {t.auto.channelTitle}
          </h3>
          <p className="mb-5 mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            {videos.length} {t.auto.channelCount}{' '}
            <a href={SOCIAL_PROFILES.youtubeCars} target="_blank" rel="noreferrer noopener" className="font-semibold text-red-700 underline-offset-4 hover:underline dark:text-red-400">
              @JECC_23
            </a>
          </p>
          <VideoGallery videos={videos} filters={['all', 'video', 'short']} labels={{ video: t.latest.longVideos }} cars={t.auto.videoCars} step={24} />
        </section>
      )}

      <InstagramCard
        id="instagram"
        handle="@___jecc___"
        href={SOCIAL_PROFILES.instagramCars}
        description={t.instagram.cars}
        photos={[
          { src: '/assets/auto/350z-duo-side.webp', focus: '62% 50%' },
          { src: '/assets/auto/350z-2007-front.webp', focus: '35% 50%' },
          { src: '/assets/auto/350z-duo-headlight.webp', focus: '50% 40%' },
        ]}
      />

      <VideoModal
        video={playing && { ...playing, url: `https://www.youtube.com/shorts/${playing.id}`, kind: 'short' }}
        onClose={() => setPlaying(null)}
      />
    </section>
  );
}
