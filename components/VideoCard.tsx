'use client';

import { Play } from 'lucide-react';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';

// Thumbnail and title that open a video. The player only loads on click.
export default function VideoCard({
  title,
  thumbnail,
  aspect,
  onPlay,
}: {
  title: string;
  thumbnail: string;
  // Tailwind aspect ratio of the thumbnail, e.g. 'aspect-video'.
  aspect: string;
  onPlay: () => void;
}) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-haspopup="dialog"
      className="group relative block w-full rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-red-400 dark:focus-visible:ring-offset-zinc-950"
    >
      <span className={cn('relative block overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-900', aspect)}>
        <img
          src={thumbnail}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        {/* Darkens the button's corner, so the red reads on any photo. */}
        <span aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,0,0,0.75),transparent_55%)]" />
        <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white transition-colors group-hover:bg-red-700">
          <Play className="h-4 w-4 translate-x-px" fill="currentColor" aria-hidden />
        </span>
      </span>
      <span className="mt-3 line-clamp-2 text-base font-semibold leading-snug group-hover:text-red-700 dark:group-hover:text-red-400">
        <span className="sr-only">{t.auto.playVideo}: </span>
        {title}
      </span>
    </button>
  );
}
