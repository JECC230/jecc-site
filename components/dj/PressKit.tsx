'use client';

import { useState } from 'react';
import { ArrowUpRight, CalendarPlus, Download, Music4 } from 'lucide-react';
import { DISCOGRAPHY } from '@/lib/discography';
import { EPK, PRESS_ASSETS, type RiderSetupId } from '@/lib/epk';
import { MAVELPOINT_ARCHIVE_URL } from '@/lib/links';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import GlassCard from '../ui/GlassCard';
import SmartImage from '../ui/SmartImage';
import RiderSelector from './RiderSelector';
import { BTN_PRIMARY, LABEL, MUTED } from './styles';

const BIO_LENGTHS = ['short', 'long'] as const;

export default function PressKit({
  onBook,
  setup,
  onSetupChange,
}: {
  onBook: () => void;
  setup: RiderSetupId;
  onSetupChange: (id: RiderSetupId) => void;
}) {
  const { t } = useLanguage();
  const [length, setLength] = useState<(typeof BIO_LENGTHS)[number]>('short');

  const facts = [
    { label: t.epk.baseLabel, value: EPK.base },
    { label: t.epk.bpmLabel, value: EPK.bpm },
  ];

  return (
    <section id="epk" aria-labelledby="epk-title" className="mb-16 scroll-mt-28">
      <h3 id="epk-title" className="mb-4 text-lg font-semibold">
        {t.epk.title}
      </h3>

      <GlassCard className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className={LABEL}>{t.epk.bioTitle}</h4>
          <div role="group" aria-label={t.epk.bioTitle} className="flex gap-1 rounded-full border border-black/10 p-1 dark:border-white/15">
            {BIO_LENGTHS.map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={length === key}
                onClick={() => setLength(key)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                  length === key
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-black'
                    : 'text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white'
                )}
              >
                {t.epk.bioLengths[key]}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 max-w-3xl space-y-4 text-base text-zinc-800 dark:text-zinc-200">
          {t.epk.bio[length].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className={LABEL}>{fact.label}</dt>
              <dd className="mt-1 text-sm font-semibold tabular-nums">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </GlassCard>

      <GlassCard className="mt-6 p-6 sm:p-8">
        <RiderSelector value={setup} onChange={onSetupChange} />
        <button type="button" onClick={onBook} className={cn(BTN_PRIMARY, 'mt-6')}>
          <CalendarPlus className="h-4 w-4" aria-hidden />
          {t.epk.booking.send}
        </button>
      </GlassCard>

      <h4 className="mb-3 mt-10 font-semibold">{t.epk.assetsTitle}</h4>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {PRESS_ASSETS.map((asset) => {
          const label = t.epk.assets[asset.id];
          return (
            <li key={asset.id}>
              <a
                href={asset.file}
                download
                aria-label={`${t.epk.download}: ${label} (${asset.spec})`}
                className="glass-panel group block overflow-hidden rounded-2xl transition-transform hover:-translate-y-0.5"
              >
                <SmartImage
                  src={asset.file}
                  alt=""
                  wrapperClassName={cn(
                    'aspect-square w-full',
                    asset.tile === 'light' && 'bg-white dark:bg-white dark:[&>div]:text-zinc-600',
                    asset.tile === 'dark' && 'bg-zinc-950 dark:bg-zinc-950'
                  )}
                  className={cn('h-full w-full', asset.tile ? 'object-contain p-8' : 'object-cover object-top')}
                />
                <span className="flex items-start justify-between gap-2 p-3">
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className={cn('block text-xs tabular-nums', MUTED)}>{asset.spec}</span>
                  </span>
                  <Download className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      <h4 className="mb-3 mt-10 font-semibold">{t.music.discographyTitle}</h4>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {DISCOGRAPHY.map((track) => (
          <a
            key={track.title}
            href={track.url}
            target="_blank"
            rel="noreferrer noopener"
            className="glass-panel group flex items-center justify-between gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5"
          >
            <span className="flex min-w-0 items-center gap-2">
              <Music4 className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-glow" aria-hidden />
              <span className="truncate">{track.title}</span>
            </span>
            <ArrowUpRight className={cn('h-4 w-4 shrink-0', MUTED)} aria-hidden />
          </a>
        ))}
      </div>

      <p className={cn('mt-6 text-sm', MUTED)}>
        <a href={MAVELPOINT_ARCHIVE_URL} target="_blank" rel="noreferrer noopener" className="underline underline-offset-4">
          {t.epk.archive}
        </a>
      </p>
    </section>
  );
}
