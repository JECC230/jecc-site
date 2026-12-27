'use client';

import { useState } from 'react';
import { ArrowUpRight, Music4 } from 'lucide-react';
import { DISCOGRAPHY, type Release } from '@/lib/discography';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import Modal from '../ui/Modal';
import SmartImage from '../ui/SmartImage';
import { AppleMusicIcon, SpotifyIcon } from '../ui/icons';
import { RAIL, RailArrows, useRail } from './Rail';
import { BTN_SECONDARY } from './styles';

// How many releases the compact rail shows; DISCOGRAPHY is newest first.
const RECENT = 8;

// Recent releases in a horizontal rail, or every cover in a grid. Picking a
// release opens its listening links.
export default function Discography() {
  const { t } = useLanguage();
  const [active, setActive] = useState<Release | null>(null);
  const { expanded, toggle, edge, slide, sectionRef, listProps } = useRail();

  const platforms = [
    { label: 'Spotify', href: active?.spotify, icon: SpotifyIcon },
    { label: 'Apple Music', href: active?.appleMusic, icon: AppleMusicIcon },
    { label: t.music.allPlatforms, href: active?.hyperFollow, icon: Music4 },
  ].filter((platform) => platform.href);

  return (
    <section ref={sectionRef} tabIndex={-1} id="discography" aria-labelledby="discography-title" className="mb-16 scroll-mt-28 outline-none">
      <div className="mb-4 flex min-h-10 items-center justify-between gap-4">
        <h3 id="discography-title" className="text-lg font-semibold">
          {t.music.discographyTitle}
        </h3>
        {!expanded && (
          <RailArrows edge={edge} slide={slide} previousLabel={t.music.previousReleases} nextLabel={t.music.nextReleases} />
        )}
      </div>
      <ul
        id="discography-list"
        {...listProps}
        className={expanded ? 'grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6' : RAIL}
      >
        {(expanded ? DISCOGRAPHY : DISCOGRAPHY.slice(0, RECENT)).map((release) => (
          <li key={release.title} className={expanded ? undefined : 'w-36 shrink-0 snap-start sm:w-44'}>
            <button
              type="button"
              onClick={() => setActive(release)}
              aria-haspopup="dialog"
              className="group block w-full rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-red-400 dark:focus-visible:ring-offset-zinc-950"
            >
              <SmartImage
                src={release.cover}
                alt=""
                wrapperClassName="aspect-square w-full overflow-hidden rounded-2xl border border-black/10 transition-shadow group-hover:shadow-accent dark:border-white/10"
                className="h-full w-full object-cover"
              />
              <span className="mt-2 block text-sm font-semibold group-hover:text-red-700 dark:group-hover:text-red-400">{release.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={toggle} aria-expanded={expanded} aria-controls="discography-list" className={cn(BTN_SECONDARY, 'mt-4')}>
        {expanded ? t.common.showLess : `${t.common.showMore} (${DISCOGRAPHY.length - RECENT})`}
      </button>

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        title={active?.title ?? ''}
        description={t.music.listenOn}
        className="max-w-sm bg-white/95 dark:bg-zinc-900/95"
      >
        {active && (
          <SmartImage
            src={active.cover}
            alt={`${t.music.coverAlt}: ${active.title}`}
            wrapperClassName="mt-5 aspect-square w-full overflow-hidden rounded-2xl"
            className="h-full w-full object-cover"
          />
        )}
        <ul className="mt-5 space-y-2">
          {platforms.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer noopener" className={cn(BTN_SECONDARY, 'w-full justify-between')}>
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-red-700 dark:text-red-400" aria-hidden />
                  {label}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </Modal>
    </section>
  );
}
