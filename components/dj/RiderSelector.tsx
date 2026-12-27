'use client';

import { useId } from 'react';
import { Check } from 'lucide-react';
import { RIDER_SETUPS, type RiderSetupId } from '@/lib/epk';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import { MUTED } from './styles';

// Booth setup picker. Native radios give arrow-key navigation and screen-reader
// state for free; useId keeps the group independent when it's on screen twice.
export default function RiderSelector({
  value,
  onChange,
  className,
}: {
  value: RiderSetupId;
  onChange: (id: RiderSetupId) => void;
  className?: string;
}) {
  const { t } = useLanguage();
  const name = useId();

  return (
    <fieldset className={className}>
      <legend className="text-sm font-semibold">{t.epk.rider.title}</legend>
      <p className={cn('mt-1 text-sm', MUTED)}>{t.epk.rider.hint}</p>
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {RIDER_SETUPS.map((setup) => {
          const selected = value === setup.id;
          return (
            <label
              key={setup.id}
              className={cn(
                'relative flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cyan-600 dark:has-[:focus-visible]:ring-cyan-glow',
                setup.preferred && 'sm:col-span-2',
                selected
                  ? 'border-zinc-900 bg-white dark:border-white dark:bg-white/10'
                  : 'border-black/10 bg-white/50 hover:border-black/30 dark:border-white/15 dark:bg-white/5 dark:hover:border-white/40'
              )}
            >
              <input
                type="radio"
                name={name}
                value={setup.id}
                checked={selected}
                onChange={() => onChange(setup.id)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={cn(
                  'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                  selected
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-black'
                    : 'border-zinc-500 dark:border-zinc-400'
                )}
              >
                {selected && <Check className="h-3.5 w-3.5" />}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{setup.name}</span>
                <span className={cn('mt-0.5 block text-xs', MUTED)}>{t.epk.rider.details[setup.id]}</span>
                <span
                  className={cn(
                    'mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold',
                    setup.preferred
                      ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-400/15 dark:text-emerald-200'
                      : 'bg-zinc-200 text-zinc-800 dark:bg-white/10 dark:text-zinc-200'
                  )}
                >
                  {setup.preferred ? t.epk.rider.preferred : t.epk.rider.accepted}
                </span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
