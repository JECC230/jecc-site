'use client';

import { ArrowUpRight } from 'lucide-react';
import type { Video } from '@/lib/videos';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import Modal from './ui/Modal';
import YoutubeEmbed from './ui/YoutubeEmbed';

type Playable = Pick<Video, 'id' | 'title' | 'url' | 'kind' | 'tracklist'>;

// Plays one video. The iframe only exists while the dialog is open.
export default function VideoModal({ video, onClose }: { video: Playable | null; onClose: () => void }) {
  const { t } = useLanguage();

  return (
    <Modal
      open={video !== null}
      onClose={onClose}
      title={video?.title ?? ''}
      className={cn('bg-white/95 dark:bg-zinc-900/95', video?.kind === 'short' ? 'max-w-md' : 'max-w-4xl')}
    >
      {video && (
        <>
          {/* Shorts are 9:16: cap the width so the whole frame fits on screen. */}
          <div className={cn('mt-5', video.kind === 'short' && 'mx-auto max-w-[calc(58vh*9/16)]')}>
            <YoutubeEmbed videoId={video.id} title={video.title} vertical={video.kind === 'short'} autoplay />
          </div>
          {video.tracklist && video.tracklist.length > 0 && (
            <>
              <h3 className="mt-6 text-sm font-semibold">{t.music.tracklistLabel}</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300">
                {video.tracklist.map((entry) => (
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
            href={video.url}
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
  );
}
