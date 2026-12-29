'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Play } from 'lucide-react';
import { formatVideoDate, type Video, type VideoCar } from '@/lib/videos';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import { BTN_SECONDARY } from './dj/styles';
import VideoModal from './VideoModal';

const INITIAL = 6;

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
      width={1280}
      height={720}
      onLoad={(e) => check(e.currentTarget)}
      onError={() => setSharp(false)}
      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
    />
  );
}

function FilterRow<K extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { key: K; label: string }[];
  value: K;
  onChange: (key: K) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          aria-pressed={value === option.key}
          onClick={() => onChange(option.key)}
          className={cn(
            'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
            value === option.key
              ? 'border-red-600 bg-red-600 text-white'
              : 'border-black/10 bg-white/70 text-zinc-700 hover:text-zinc-950 dark:border-white/15 dark:bg-white/10 dark:text-zinc-200 dark:hover:text-white'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

// Thumbnail grid with light filters. No player loads with the page: the iframe
// is only created when a video is opened.
export default function VideoGallery({
  videos,
  filters,
  labels,
  cars,
  step = 12,
}: {
  videos: Video[];
  filters: VideoFilter[];
  // Replaces the default name of a filter.
  labels?: Partial<Record<VideoFilter, string>>;
  // Adds a row that filters by car, on top of the format one.
  cars?: Record<VideoCar, string>;
  // How many more "Show more" adds.
  step?: number;
}) {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<VideoFilter>('all');
  const [active, setActive] = useState<Video | null>(null);
  const [limit, setLimit] = useState(INITIAL);
  const [car, setCar] = useState<VideoCar | 'all'>('all');
  const lessRef = useRef<HTMLButtonElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const ofCar = (key: VideoCar | 'all') => (key === 'all' ? videos : videos.filter((video) => video.car === key));
  const pool = ofCar(car);
  // The feed changes on its own, so never offer a filter with nothing behind it.
  const available = filters.filter((key) => pool.some((video) => matches(video, key)));
  const matching = pool.filter((video) => matches(video, filter));
  const remaining = matching.length - limit;

  const carOptions = cars
    ? (['all', ...Object.keys(cars)] as (VideoCar | 'all')[])
        .map((key) => ({ key, count: ofCar(key).length }))
        .filter(({ count }) => count > 0)
        .map(({ key, count }) => ({ key, label: `${key === 'all' ? t.latest.allCars : cars[key]} (${count})` }))
    : [];

  const pickCar = (key: VideoCar | 'all') => {
    setCar(key);
    setLimit(INITIAL);
    // Not every car has long videos.
    if (!ofCar(key).some((video) => matches(video, filter))) setFilter('all');
  };

  const showMore = () => {
    // Synchronous, so "Show less" is already visible and can take the focus when
    // "Show more" goes away.
    flushSync(() => setLimit(limit + step));
    if (remaining <= step) lessRef.current?.focus({ preventScroll: true });
  };

  const showLess = () => {
    setLimit(INITIAL);
    // The list just got much shorter: go back to its start, focus included.
    topRef.current?.focus({ preventScroll: true });
    topRef.current?.scrollIntoView({ block: 'start' });
  };

  return (
    <div ref={topRef} tabIndex={-1} className="scroll-mt-28 outline-none">
      <div className="mb-6 space-y-3 empty:hidden">
        {carOptions.length > 2 && <FilterRow label={t.latest.carFilterLabel} options={carOptions} value={car} onChange={pickCar} />}
        {available.length > 2 && (
          <FilterRow
            label={t.latest.filterLabel}
            options={available.map((key) => ({ key, label: labels?.[key] ?? t.latest.filters[key] }))}
            value={filter}
            onChange={(key) => {
              setFilter(key);
              setLimit(INITIAL);
            }}
          />
        )}
      </div>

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
        <div className="mt-6 flex flex-wrap gap-3">
          {remaining > 0 && (
            <button type="button" onClick={showMore} className={BTN_SECONDARY}>
              {t.common.showMore} ({remaining})
            </button>
          )}
          {limit > INITIAL && (
            <button ref={lessRef} type="button" onClick={showLess} className={BTN_SECONDARY}>
              {t.common.showLess}
            </button>
          )}
        </div>
      )}

      <VideoModal video={active} onClose={() => setActive(null)} />
    </div>
  );
}
