'use client';

import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Images } from 'lucide-react';
import { ARCHIVE_SESSIONS, formatEventDate, sortedPastEvents, type PastEvent } from '@/lib/events';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import Badge from '../ui/Badge';
import GlassCard from '../ui/GlassCard';
import Modal from '../ui/Modal';
import SmartImage from '../ui/SmartImage';
import EventCover from './EventCover';
import { BTN_SECONDARY, MUTED } from './styles';

export default function PastEvents() {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState<PastEvent | null>(null);

  return (
    <section id="past-events" aria-labelledby="past-events-title" className="mb-16 scroll-mt-28">
      <h3 id="past-events-title" className="mb-4 text-lg font-semibold">
        {t.events.pastTitle}
      </h3>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sortedPastEvents().map((event) => {
          const gallery = event.gallery ?? [];
          const links = [
            { href: event.setUrl, label: t.events.watchSet },
            { href: event.recapUrl, label: t.events.watchRecap },
          ].filter((link) => link.href);

          return (
            <GlassCard key={event.id} className="relative flex flex-col overflow-hidden">
              <EventCover
                src={event.flyerImage || event.coverImage}
                contain={Boolean(event.flyerImage)}
                alt={`${event.title}, ${event.venue}`}
                className="aspect-[4/3] w-full" />
              <div className="flex flex-1 flex-col p-5">
                <h4 className="font-semibold">{event.title}</h4>
                <p className={cn('mt-1 text-sm', MUTED)}>
                  {event.venue} · {event.city}
                </p>
                <p className={cn('text-sm', MUTED)}>
                  <time dateTime={event.date}>{formatEventDate(event.date, lang)}</time>
                </p>
                {event.genres && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {event.genres.map((genre) => (
                      <li key={genre}>
                        <Badge>{genre}</Badge>
                      </li>
                    ))}
                  </ul>
                )}
                {(links.length > 0 || gallery.length > 0) && (
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4">
                    {gallery.length > 0 && (
                      // The ::after stretches the hit area over the whole card. A hover
                      // transform would shrink it back to the button, hence transform-none.
                      <button
                        type="button"
                        onClick={() => setActive(event)}
                        aria-haspopup="dialog"
                        aria-label={`${t.events.viewGallery}: ${event.title}`}
                        className={cn(BTN_SECONDARY, "hover:transform-none after:absolute after:inset-0 after:rounded-3xl after:content-['']")}
                      >
                        <Images className="h-4 w-4" aria-hidden />
                        {t.events.viewGallery} ({gallery.length})
                      </button>
                    )}
                    {links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${link.label}: ${event.title}`}
                        className="relative z-10 inline-flex items-center gap-1 py-1 text-sm font-semibold text-red-700 underline-offset-4 hover:underline dark:text-red-400"
                      >
                        {link.label}
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>

      {ARCHIVE_SESSIONS.length > 0 && (
        <details className="group glass-panel mt-6 rounded-3xl">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-5 py-4 [&::-webkit-details-marker]:hidden">
            <span>
              <span className="block text-sm font-semibold">{t.events.archiveTitle}</span>
              <span className={cn('block text-xs', MUTED)}>{t.events.archiveNote}</span>
            </span>
            <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <ul className="grid grid-cols-1 gap-4 px-5 pb-5 pt-1 sm:grid-cols-2">
            {ARCHIVE_SESSIONS.map((session) => {
              const place = [session.venue, session.city].filter(Boolean).join(' · ');
              return (
                <li key={session.id} className="flex items-center gap-4">
                  <EventCover
                    src={session.flyerImage || session.coverImage}
                    contain={Boolean(session.flyerImage)}
                    alt={session.title}
                    className="h-24 w-24 shrink-0 rounded-2xl"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{session.title}</p>
                    {place && <p className={cn('text-xs', MUTED)}>{place}</p>}
                    <p className="mt-2 inline-block rounded-full bg-zinc-200 px-2.5 py-0.5 text-xs font-semibold text-zinc-800 dark:bg-white/10 dark:text-zinc-200">
                      {t.events.unverifiedDate}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </details>
      )}

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        title={active?.title ?? ''}
        description={active ? `${active.venue} · ${active.city} · ${formatEventDate(active.date, lang)}` : undefined}
        className="max-w-4xl bg-white/95 dark:bg-zinc-900/95"
      >
        <ul className="mt-6 grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
          {active?.gallery?.map((photo) => (
            <li key={photo.src}>
              <SmartImage
                src={photo.src}
                alt={photo.alt}
                wrapperClassName="min-h-48 overflow-hidden rounded-2xl"
                className="h-auto w-full"
              />
            </li>
          ))}
        </ul>
      </Modal>
    </section>
  );
}
