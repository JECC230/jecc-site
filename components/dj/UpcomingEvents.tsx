'use client';

import { useEffect, useState } from 'react';
import { CalendarDays, CalendarPlus, MapPin, Ticket } from 'lucide-react';
import { formatEventDate, sortedUpcomingEvents, todayInChihuahua, type UpcomingEvent } from '@/lib/events';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import Badge from '../ui/Badge';
import GlassCard from '../ui/GlassCard';
import EventCover from './EventCover';
import { BTN_PRIMARY, BTN_SECONDARY, LABEL, MUTED } from './styles';

function UpcomingCard({ event }: { event: UpcomingEvent }) {
  const { t, lang } = useLanguage();
  const paid = event.access === 'paid';

  return (
    <GlassCard className="flex flex-col overflow-hidden">
      {event.coverImage && <EventCover src={event.coverImage} alt={event.title} className="aspect-video w-full" />}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              'rounded-full px-3 py-1 text-xs font-semibold',
              paid
                ? 'bg-amber-100 text-amber-900 dark:bg-amber-400/15 dark:text-amber-200'
                : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-400/15 dark:text-emerald-200'
            )}
          >
            {paid ? t.events.paid : t.events.free}
          </span>
          {paid && event.priceLabel && <span className="text-sm font-semibold tabular-nums">{event.priceLabel}</span>}
        </div>

        <h4 className="mt-4 text-xl font-semibold tracking-tight">{event.title}</h4>
        <p className={cn('mt-2 flex items-center gap-2 text-sm', MUTED)}>
          <CalendarDays className="h-4 w-4 shrink-0" aria-hidden />
          <time dateTime={event.date}>{formatEventDate(event.date, lang)}</time>
        </p>
        <p className={cn('mt-1 flex items-center gap-2 text-sm', MUTED)}>
          <MapPin className="h-4 w-4 shrink-0" aria-hidden />
          <span>
            <span className="sr-only">{t.events.location}: </span>
            {event.venue} · {event.city}
          </span>
        </p>

        {event.lineup.length > 0 && (
          <div className="mt-5">
            <p className={LABEL}>{t.events.lineup}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {event.lineup.map((artist) => (
                <li key={artist}>
                  <Badge>{artist}</Badge>
                </li>
              ))}
            </ul>
          </div>
        )}

        {event.notes && <p className={cn('mt-4 text-sm', MUTED)}>{event.notes[lang]}</p>}

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {paid && event.ticketUrl && (
            <a href={event.ticketUrl} target="_blank" rel="noreferrer noopener" className={BTN_PRIMARY}>
              <Ticket className="h-4 w-4" aria-hidden />
              {t.events.buyTickets}
            </a>
          )}
          <a href={event.mapsUrl} target="_blank" rel="noreferrer noopener" className={BTN_SECONDARY}>
            <MapPin className="h-4 w-4" aria-hidden />
            {t.events.openMaps}
          </a>
        </div>
      </div>
    </GlassCard>
  );
}

export default function UpcomingEvents({ onBook }: { onBook: () => void }) {
  const { t } = useLanguage();
  // The HTML is static, so expired dates can only be dropped in the browser.
  // Starting undefined keeps the first render identical to the server's.
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(todayInChihuahua()), []);

  const events = sortedUpcomingEvents(today);

  return (
    <section id="events" aria-labelledby="events-title" className="mb-16 scroll-mt-28">
      <h3 id="events-title" className="mb-4 text-lg font-semibold">
        {t.events.upcomingTitle}
      </h3>
      {events.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {events.map((event) => (
            <UpcomingCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <GlassCard className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold">{t.events.noUpcomingTitle}</p>
            <p className={cn('mt-1 text-sm', MUTED)}>{t.events.noUpcomingBody}</p>
          </div>
          <button type="button" onClick={onBook} className={cn(BTN_SECONDARY, 'shrink-0')}>
            <CalendarPlus className="h-4 w-4" aria-hidden />
            {t.epk.bookingCta}
          </button>
        </GlassCard>
      )}
    </section>
  );
}
