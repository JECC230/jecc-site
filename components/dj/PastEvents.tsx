'use client';

import { ArrowUpRight } from 'lucide-react';
import { formatEventDate, sortedPastEvents } from '@/lib/events';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import Badge from '../ui/Badge';
import GlassCard from '../ui/GlassCard';
import EventCover from './EventCover';
import { MUTED } from './styles';

export default function PastEvents() {
  const { t, lang } = useLanguage();

  return (
    <section id="past-events" aria-labelledby="past-events-title" className="mb-16 scroll-mt-28">
      <h3 id="past-events-title" className="mb-4 text-lg font-semibold">
        {t.events.pastTitle}
      </h3>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sortedPastEvents().map((event) => {
          const links = [
            { href: event.setUrl, label: t.events.watchSet },
            { href: event.recapUrl, label: t.events.watchRecap },
          ].filter((link) => link.href);

          return (
            <GlassCard key={event.id} className="flex flex-col overflow-hidden">
              <EventCover src={event.coverImage} alt={`${event.title}, ${event.venue}`} className="aspect-[4/3] w-full" />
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
                {links.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4">
                    {links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${link.label}: ${event.title}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-800 underline-offset-4 hover:underline dark:text-cyan-glow"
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
    </section>
  );
}
