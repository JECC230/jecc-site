'use client';

import { ArrowUpRight, Download, Film, Mail } from 'lucide-react';
import { SITE } from '@/lib/data';
import { PRESS_CATEGORIES, PUBLISHED_PRESS_ASSETS, type PressAsset } from '@/lib/epk';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import GlassCard from '../ui/GlassCard';
import SmartImage from '../ui/SmartImage';
import { BTN_SECONDARY, MUTED } from './styles';

function AssetCard({ asset }: { asset: PressAsset }) {
  const { t, lang } = useLanguage();
  const external = asset.externalUrl !== undefined;
  const label = external ? asset.label[lang] : t.epk.assets[asset.id];
  const tile = external ? undefined : asset.tile;
  const image = external ? asset.preview : asset.file;
  const Icon = external ? ArrowUpRight : Download;

  return (
    <a
      {...(external ? { href: asset.externalUrl, target: '_blank', rel: 'noreferrer noopener' } : { href: asset.file, download: true })}
      aria-label={`${external ? t.epk.open : t.epk.download}: ${label} (${asset.spec})`}
      className="block overflow-hidden rounded-2xl border border-black/10 bg-white/60 transition-transform hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5"
    >
      {image ? (
        <SmartImage
          src={image}
          alt=""
          wrapperClassName={cn(
            'aspect-square w-full',
            tile === 'light' && 'bg-white dark:bg-white dark:[&>div]:text-zinc-600',
            tile === 'dark' && 'bg-zinc-950 dark:bg-zinc-950'
          )}
          className={cn('h-full w-full', tile ? 'object-contain p-8' : 'object-cover object-top')}
        />
      ) : (
        <span className="flex aspect-square w-full items-center justify-center bg-zinc-950 text-zinc-200">
          <Film className="h-8 w-8" aria-hidden />
        </span>
      )}
      <span className="flex items-start justify-between gap-2 p-3">
        <span className="min-w-0">
          <span className="block text-sm font-semibold">{label}</span>
          <span className={cn('block text-xs tabular-nums', MUTED)}>{asset.spec}</span>
        </span>
        <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      </span>
    </a>
  );
}

// Press downloads, one panel per category. A category without assets is left
// out, except clean clips: those can be requested by email. Once some are public,
// the email stays as a secondary link.
export default function PressAssets() {
  const { t } = useLanguage();
  const mailto = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(t.epk.brollSubject)}`;
  // With several clips their panel takes a full row, or it would stretch its
  // neighbour into a tall, mostly empty box.
  const wideClips = PUBLISHED_PRESS_ASSETS.filter((asset) => asset.category === 'broll').length > 2;

  return (
    <>
      <h4 className="mb-3 mt-10 font-semibold">{t.epk.assetsTitle}</h4>
      <div className={cn('grid grid-cols-1 gap-6 md:grid-cols-2', wideClips && 'lg:grid-cols-3')}>
        {PRESS_CATEGORIES.map((category) => {
          const assets = PUBLISHED_PRESS_ASSETS.filter((asset) => asset.category === category);
          if (assets.length === 0 && category !== 'broll') return null;
          const wide = wideClips && category === 'broll';
          return (
            <GlassCard key={category} className={cn('flex flex-col p-5 sm:p-6', wide && 'col-span-full')}>
              <h5 className="mb-4 text-sm font-semibold">{t.epk.assetCategories[category]}</h5>
              {assets.length > 0 ? (
                <>
                  <ul className={cn('grid grid-cols-2 gap-4', wide && 'md:grid-cols-4')}>
                    {assets.map((asset) => (
                      <li key={asset.id}>
                        <AssetCard asset={asset} />
                      </li>
                    ))}
                  </ul>
                  {category === 'broll' && (
                    <p className={cn('mt-4 text-sm', MUTED)}>
                      {t.epk.brollMore}{' '}
                      <a href={mailto} className="font-semibold underline underline-offset-4">
                        {t.epk.brollRequest}
                      </a>
                    </p>
                  )}
                </>
              ) : (
                <div className="flex flex-1 flex-col items-start justify-center gap-4">
                  <Film className={cn('h-7 w-7', MUTED)} aria-hidden />
                  <p className={cn('text-sm', MUTED)}>{t.epk.brollEmpty}</p>
                  <a href={mailto} className={BTN_SECONDARY}>
                    <Mail className="h-4 w-4" aria-hidden />
                    {t.epk.brollRequest}
                  </a>
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
    </>
  );
}
