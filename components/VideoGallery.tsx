'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { formatVideoDate, type Video } from '@/lib/videos';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import { BTN_SECONDARY } from './dj/styles';
import Modal from './ui/Modal';
import YoutubeEmbed from './ui/YoutubeEmbed';

const INITIAL = 6;
const STEP = 12;

export type VideoFilter = 'all' | Video['category'] | Video['kind'] | NonNullable<Video['set']>;

const matches = (video: Video, filter: VideoFilter) =>
  filter === 'all' || video.category === filter || video.kind === filter || video.set === filter;

// 1280x720 when YouTube has it. For older uploads it answers with a tiny grey
// placeholder instead, so fall back to the 480x360 frame every video has.
function Thumbnail({ id }: { id: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [sharp, setSharp] = useState(true);
  const check = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth <= 120) setSharp(false);
  };
  // The image may have settled before React hydrated and could see its events.
  useEffect(() => check(ref.current), []);

  return (
    <img
      ref={ref}
      src={`https://i.ytimg.com/vi/${id}/${sharp ? 'hq720' : 'hqdefault'}.jpg`}
      alt=""
      loading="lazy"
      decoding="async"
      onLoad={(e) => check(e.currentTarget)}
      onError={() => setSharp(false)}
      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
    />
  );
}

// Thumbnail grid with light filters. No player loads with the page: the iframe
// is only created when a video is opened.
export default function VideoGallery({ videos, filters }: { videos: Video[]; filters: VideoFilter[] }) {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<VideoFilter>('all');
  const [active, setActive] = useState<Video | null>(null);
  const [limit, setLimit] = useState(INITIAL);
  const topRef = useRef<HTMLDivElement>(null);

  // The feed changes on its own, so never offer a filter with nothing behind it.
  const available = filters.filter((key) => videos.some((video) => matches(video, key)));
  const matching = videos.filter((video) => matches(video, filter));
  const remaining = matching.length - limit;

  const toggleMore = () => {
    if (remaining > 0) return setLimit(limit + STEP);
    setLimit(INITIAL);
    // The list just got much shorter: bring its start back into view.
    topRef.current?.scrollIntoView({ block: 'start' });
  };

  return (
    <div ref={topRef} className="scroll-mt-28">
      {available.length > 2 && (
        <div role="group" aria-label={t.latest.filterLabel} className="mb-6 flex flex-wrap gap-2">
          {available.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => {
                setFilter(key);
                setLimit(INITIAL);
              }}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                filter === key
                  ? 'border-red-600 bg-red-600 text-white'
                  : 'border-black/10 bg-white/70 text-zinc-700 hover:text-zinc-950 dark:border-white/15 dark:bg-white/10 dark:text-zinc-200 dark:hover:text-white'
              )}
            >
              {t.latest.filters[key]}
            </button>
          ))}
        </div>
      )}

      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {matching.slice(0, limit).map((video) => (
          <li key={video.id}>
            <button
              type="button"
              onClick={() => setActive(video)}
              aria-haspopup="dialog"
              className="glass-card group flex h-full w-full flex-col overflow-hidden text-left outline-none focus-visible:ring-2 focus-visible:ring-red-600 dark:focus-visible:ring-red-400"
            >
              <span className="relative block aspect-video w-full overflow-hidden bg-zinc-200 dark:bg-zinc-900">
                <Thumbnail id={video.id} />
                {video.set && (
                  <span aria-hidden className="absolute left-3 top-3 rounded-full bg-black/80 px-2.5 py-1 text-xs font-semibold text-white">
                    {t.latest.sets[video.set]}
                  </span>
                )}
                <span className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white">
                  <Play className="h-4 w-4 translate-x-px" fill="currentColor" aria-hidden />
                </span>
              </span>
              <span className="flex w-full flex-1 flex-col p-5">
                <span className="line-clamp-2 text-base font-semibold leading-snug tracking-tight">{video.title}</span>
                <span className="mt-auto pt-3 text-xs text-zinc-600 dark:text-zinc-300">
                  {t.latest.categories[video.category]} · {video.set ? t.latest.sets[video.set] : t.latest.kinds[video.kind]} ·{' '}
                  <time dateTime={video.publishedAt}>{formatVideoDate(video.publishedAt, lang)}</time>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {matching.length > INITIAL && (
        <button type="button" onClick={toggleMore} className={cn(BTN_SECONDARY, 'mt-6')}>
          {remaining > 0 ? `${t.common.showMore} (${remaining})` : t.common.showLess}
        </button>
      )}

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        title={active?.title ?? ''}
        className={cn('bg-white/95 dark:bg-zinc-900/95', active?.kind === 'short' ? 'max-w-md' : 'max-w-4xl')}
      >
        {active && (
          <>
            {/* Shorts are 9:16: cap the width so the whole frame fits on screen. */}
            <div className={cn('mt-5', active.kind === 'short' && 'mx-auto max-w-[calc(58vh*9/16)]')}>
              <YoutubeEmbed videoId={active.id} title={active.title} vertical={active.kind === 'short'} autoplay />
            </div>
            {active.tracklist && active.tracklist.length > 0 && (
              <>
                <h3 className="mt-6 text-sm font-semibold">{t.music.tracklistLabel}</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300">
                  {active.tracklist.map((entry) => (
                    <li key={`${entry.time}-${entry.track}`} className="flex gap-3">
                      <span className="w-12 shrink-0 font-mono tabular-nums text-red-700 dark:text-red-400">{entry.time}</span>
                      <span>
                        {entry.artist} — {entry.track}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {/* Keep a control after the player: it lets Tab leave the iframe
                and land back inside the focus trap. */}
            <a
              href={active.url}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-red-700 underline-offset-4 hover:underline dark:text-red-400"
            >
              {t.latest.watch}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </>
        )}
      </Modal>
    </div>
  );
}
