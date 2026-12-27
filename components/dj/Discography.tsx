'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Music4 } from 'lucide-react';
import { DISCOGRAPHY, type Release } from '@/lib/discography';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import Modal from '../ui/Modal';
import SmartImage from '../ui/SmartImage';
import { AppleMusicIcon, SpotifyIcon } from '../ui/icons';
import { BTN_SECONDARY } from './styles';

// How many releases the compact rail shows; DISCOGRAPHY is newest first.
const RECENT = 8;

// Recent releases in a horizontal rail, or every cover in a grid. Picking a
// release opens its listening links.
export default function Discography() {
  const { t } = useLanguage();
  const [active, setActive] = useState<Release | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [edge, setEdge] = useState<'start' | 'end' | null>('start');
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLUListElement>(null);

  const updateEdge = () => {
    const rail = railRef.current;
    if (!rail) return;
    const end = rail.scrollWidth - rail.clientWidth;
    setEdge(rail.scrollLeft <= 4 ? 'start' : rail.scrollLeft >= end - 4 ? 'end' : null);
  };

  const slide = (direction: 1 | -1) => {
    const rail = railRef.current;
    rail?.scrollBy({ left: direction * rail.clientWidth * 0.8 });
  };

  const toggle = () => {
    setExpanded(!expanded);
    setEdge('start');
    if (expanded) sectionRef.current?.scrollIntoView({ block: 'start' });
  };

  const arrows = [
    { label: t.music.previousReleases, icon: ChevronLeft, direction: -1, off: edge === 'start' },
    { label: t.music.nextReleases, icon: ChevronRight, direction: 1, off: edge === 'end' },
  ] as const;

  const platforms = [
    { label: 'Spotify', href: active?.spotify, icon: SpotifyIcon },
    { label: 'Apple Music', href: active?.appleMusic, icon: AppleMusicIcon },
    { label: t.music.allPlatforms, href: active?.hyperFollow, icon: Music4 },
  ].filter((platform) => platform.href);

  return (
    <section ref={sectionRef} id="discography" aria-labelledby="discography-title" className="mb-16 scroll-mt-28">
      <div className="mb-4 flex min-h-10 items-center justify-between gap-4">
        <h3 id="discography-title" className="text-lg font-semibold">
          {t.music.discographyTitle}
        </h3>
        {!expanded && (
          <div className="flex gap-2">
            {arrows.map(({ label, icon: Icon, direction, off }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                aria-disabled={off}
                onClick={() => slide(direction)}
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 transition-opacity dark:border-white/15 dark:bg-white/10',
                  off && 'cursor-default opacity-40'
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
              </button>
            ))}
          </div>
        )}
      </div>
      {/* Both pan directions stay on: with pan-x alone, a swipe that starts on a
          cover could not scroll the page. data-lenis-prevent leaves trackpad
          gestures over the rail to the browser. */}
      <ul
        id="discography-list"
        ref={railRef}
        onScroll={expanded ? undefined : updateEdge}
        data-lenis-prevent={expanded ? undefined : true}
        className={
          expanded
            ? 'grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6'
            : '-mx-2 flex touch-pan-x touch-pan-y snap-x snap-mandatory scroll-px-2 gap-4 overflow-x-auto overscroll-x-contain scroll-smooth px-2 py-2 motion-reduce:scroll-auto'
        }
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
