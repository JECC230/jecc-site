'use client';

import { ArrowUpRight, Instagram } from 'lucide-react';
import type { AssetPath } from '@/lib/data';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import { BTN_PRIMARY, BTN_SECONDARY, MUTED } from './dj/styles';
import { TikTokIcon } from './ui/icons';

// A way into an Instagram profile. The photos are our own files, picked by hand:
// nothing is requested from Instagram, so there is no script, cookie or feed that
// can break.
export default function InstagramCard({
  id,
  handle,
  href,
  description,
  photos,
  tiktok,
}: {
  id: string;
  handle: string;
  href: string;
  description: string;
  // Three square crops. `focus` is a CSS object-position.
  photos: { src: AssetPath; focus?: string }[];
  // The TikTok account on the same subject.
  tiktok?: { handle: string; href: string };
}) {
  const { t } = useLanguage();

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="glass-panel mb-16 scroll-mt-28 overflow-hidden rounded-3xl md:grid md:grid-cols-[1fr_1.35fr]">
      <div className="flex flex-col items-start p-6 sm:p-8">
        <Instagram className="h-6 w-6 text-red-700 dark:text-red-400" aria-hidden />
        <h3 id={`${id}-title`} className="mt-4 text-2xl font-semibold tracking-tight">
          {handle}
        </h3>
        <p className={cn('mt-2 max-w-sm text-base leading-relaxed', MUTED)}>{description}</p>
        <div className="mt-6 flex flex-wrap gap-2 md:mt-auto md:pt-6">
          <a href={href} target="_blank" rel="noreferrer noopener" className={BTN_PRIMARY}>
            {t.instagram.cta}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          {tiktok && (
            <a href={tiktok.href} target="_blank" rel="noreferrer noopener" className={BTN_SECONDARY}>
              <TikTokIcon className="h-4 w-4" aria-hidden />
              TikTok {tiktok.handle}
            </a>
          )}
        </div>
      </div>
      <ul className="grid grid-cols-3 content-start gap-1.5 p-1.5 pt-0 md:pl-0 md:pt-1.5">
        {photos.map((photo, i) => (
          <li key={photo.src} className={cn('relative aspect-square overflow-hidden rounded-[1.25rem]', i === 0 && 'col-span-2 row-span-2')}>
            <img
              src={photo.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: photo.focus }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
