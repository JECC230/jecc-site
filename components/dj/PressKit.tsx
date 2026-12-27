'use client';

import { useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { EPK, type RiderSetupId } from '@/lib/epk';
import { MAVELPOINT_ARCHIVE_URL } from '@/lib/links';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import GlassCard from '../ui/GlassCard';
import PressAssets from './PressAssets';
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
    <section id="epk" aria-labelledby="epk-title" tabIndex={-1} className="scroll-mt-28 outline-none">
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

      <PressAssets />

      <p className={cn('mt-6 text-sm', MUTED)}>
        <a href={MAVELPOINT_ARCHIVE_URL} target="_blank" rel="noreferrer noopener" className="underline underline-offset-4">
          {t.epk.archive}
        </a>
      </p>
    </section>
  );
}
