'use client';

import { useState } from 'react';
import { ArrowUpRight, Music4 } from 'lucide-react';
import { DISCOGRAPHY, type Release } from '@/lib/discography';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import Modal from '../ui/Modal';
import SmartImage from '../ui/SmartImage';
import { AppleMusicIcon, SpotifyIcon } from '../ui/icons';
import { BTN_SECONDARY } from './styles';

// Cover gallery; picking a release opens its listening links.
export default function Discography() {
  const { t } = useLanguage();
  const [active, setActive] = useState<Release | null>(null);

  const platforms = [
    { label: 'Spotify', href: active?.spotify, icon: SpotifyIcon },
    { label: 'Apple Music', href: active?.appleMusic, icon: AppleMusicIcon },
    { label: t.music.allPlatforms, href: active?.hyperFollow, icon: Music4 },
  ].filter((platform) => platform.href);

  return (
    <section id="discography" aria-labelledby="discography-title" className="mb-16 scroll-mt-28">
      <h3 id="discography-title" className="mb-4 text-lg font-semibold">
        {t.music.discographyTitle}
      </h3>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
        {DISCOGRAPHY.map((release) => (
          <li key={release.title}>
            <button
              type="button"
              onClick={() => setActive(release)}
              aria-haspopup="dialog"
              className="group block w-full rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-4 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-red-400 dark:focus-visible:ring-offset-zinc-950"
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
