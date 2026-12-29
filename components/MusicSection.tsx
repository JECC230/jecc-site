'use client';

import { useState, type MouseEvent } from 'react';
import { useLenis } from 'lenis/react';
import { ArrowDown, CalendarPlus, Disc3, Link2, Youtube } from 'lucide-react';
import { DJ_GEAR, MUSIC_GENRES } from '@/lib/data';
import { ARTIST_MEDIA, OFFICIAL_LINKS, SOCIAL_PROFILES } from '@/lib/links';
import { DEFAULT_RIDER_SETUP, type RiderSetupId } from '@/lib/epk';
import { DJ_VIDEOS } from '@/lib/videos';
import { useLanguage } from '@/app/providers';
import SectionHeading from './ui/SectionHeading';
import Badge from './ui/Badge';
import GlassCard from './ui/GlassCard';
import SmartImage from './ui/SmartImage';
import InstagramCard from './InstagramCard';
import VideoGallery from './VideoGallery';
import BookingModal from './dj/BookingModal';
import Discography from './dj/Discography';
import PastEvents from './dj/PastEvents';
import PressKit from './dj/PressKit';
import UpcomingEvents from './dj/UpcomingEvents';
import { BTN_PRIMARY, BTN_SECONDARY } from './dj/styles';
import { AppleMusicIcon, SoundCloudIcon, SpotifyIcon } from './ui/icons';

const STREAMING_LINKS = [
  { label: 'Spotify', href: SOCIAL_PROFILES.spotify, icon: SpotifyIcon },
  { label: 'Apple Music', href: SOCIAL_PROFILES.appleMusic, icon: AppleMusicIcon },
  { label: 'SoundCloud', href: SOCIAL_PROFILES.soundcloud, icon: SoundCloudIcon },
  { label: 'YouTube', href: SOCIAL_PROFILES.youtube, icon: Youtube },
  { label: 'Linktree', href: OFFICIAL_LINKS.linktree, icon: Link2 },
];

export default function MusicSection() {
  const { t } = useLanguage();
  const lenis = useLenis();
  const [bookingOpen, setBookingOpen] = useState(false);
  // Shared by the press kit and the booking modal, so a choice carries over.
  const [setup, setSetup] = useState<RiderSetupId>(DEFAULT_RIDER_SETUP);
  const openBooking = () => setBookingOpen(true);

  // Glide to the press kit; without JS or Lenis the plain #epk anchor still works.
  const jumpToEpk = (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('epk');
    if (!lenis || !target) return;
    e.preventDefault();
    window.history.pushState(null, '', '#epk');
    // Move keyboard focus too, so the next Tab continues from the press kit.
    target.focus({ preventScroll: true });
    lenis.scrollTo(target, {
      offset: -parseFloat(getComputedStyle(target).scrollMarginTop),
      duration: 1.2,
      immediate: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  };

  return (
    <section id="music" className="section-shell">
      <SectionHeading as="h1" kicker={t.music.kicker} title={t.music.title} intro={t.music.intro} />

      <GlassCard className="mb-10 overflow-hidden rounded-3xl">
        <div className="relative h-40 w-full sm:h-56">
          <SmartImage
            src={ARTIST_MEDIA.cover}
            alt={`${t.music.coverAlt}: JECC`}
            wrapperClassName="h-full w-full"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        </div>
        <div className="flex flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="-mt-12 flex items-end gap-4 sm:-mt-14">
            <SmartImage
              src={ARTIST_MEDIA.avatar}
              alt="JECC"
              wrapperClassName="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-4 border-white shadow-glass dark:border-zinc-950 sm:h-28 sm:w-28"
              className="h-full w-full object-cover"
            />
            <div className="pb-1">
              <p className="text-lg font-semibold">JECC</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">{t.hero.roles[2]}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={openBooking} className={BTN_PRIMARY}>
              <CalendarPlus className="h-4 w-4" aria-hidden />
              {t.epk.bookingCta}
            </button>
            <a href="#epk" onClick={jumpToEpk} className={BTN_SECONDARY}>
              <ArrowDown className="h-4 w-4" aria-hidden />
              {t.music.epkCta}
            </a>
          </div>
        </div>
      </GlassCard>

      <div className="mb-10 flex flex-wrap items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-300">{t.music.streamingTitle}</span>
        {STREAMING_LINKS.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer noopener"
              className="glass-panel flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-transform hover:-translate-y-0.5"
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </a>
          );
        })}
      </div>

      <div className="mb-14 flex flex-wrap gap-2">
        {MUSIC_GENRES.map((genre) => (
          <Badge key={genre} className="gap-2">
            <Disc3 className="h-3.5 w-3.5" />
            {genre}
          </Badge>
        ))}
      </div>

      <UpcomingEvents onBook={openBooking} />
      <PastEvents />
      <Discography />

      {DJ_VIDEOS.length > 0 && (
        <section id="videos" aria-labelledby="videos-title" className="mb-16 scroll-mt-28">
          <h3 id="videos-title" className="mb-4 text-lg font-semibold">
            {t.music.setsTitle}
          </h3>
          <VideoGallery videos={DJ_VIDEOS} filters={['all', 'video', 'live', 'studio', 'short']} />
        </section>
      )}

      <InstagramCard
        id="instagram"
        handle="@jecc23"
        href={SOCIAL_PROFILES.instagram}
        description={t.instagram.dj}
        tiktok={{ handle: '@jecc__23', href: SOCIAL_PROFILES.tiktok }}
        photos={[
          { src: '/assets/gigs/epicentro-foro-2026-09.webp', focus: '50% 30%' },
          { src: '/assets/gigs/hard-rock-riviera-maya-2025-09.webp' },
          { src: '/assets/gigs/epicentro-foro-2026-09-03.webp', focus: '50% 60%' },
        ]}
      />

      <GlassCard className="mb-16 grid grid-cols-1 gap-6 p-6 sm:p-8 md:grid-cols-2">
        <div>
          <h3 className="mb-2 text-lg font-semibold">{t.music.gearTitle}</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">{t.music.gearIntro}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {DJ_GEAR.map((gear) => (
            <li key={gear} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-glow" />
              <span className="font-mono text-[13px] text-zinc-700 dark:text-zinc-300">{gear}</span>
            </li>
          ))}
        </ul>
      </GlassCard>

      <PressKit onBook={openBooking} setup={setup} onSetupChange={setSetup} />

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} setup={setup} onSetupChange={setSetup} />
    </section>
  );
}
