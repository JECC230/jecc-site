'use client';

import { useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AUTO_GALLERY } from '@/lib/data';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import Modal from './ui/Modal';
import SmartImage from './ui/SmartImage';
import { BTN_SECONDARY, MUTED } from './dj/styles';

const SPAN = { large: 'col-span-2 row-span-2', wide: 'col-span-2' } as const;

export default function AutoGallery() {
  const { t } = useLanguage();
  const [index, setIndex] = useState<number | null>(null);

  const photo = index === null ? null : AUTO_GALLERY[index];
  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + AUTO_GALLERY.length) % AUTO_GALLERY.length));
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  };

  return (
    <section aria-labelledby="auto-gallery-title">
      <h3 id="auto-gallery-title" className="mb-4 text-lg font-semibold">
        {t.auto.galleryTitle}
      </h3>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {AUTO_GALLERY.map((item, i) => (
          <li key={item.id} className={cn(item.size ? SPAN[item.size] : 'aspect-square', item.size === 'large' && 'aspect-square')}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-haspopup="dialog"
              aria-label={`${t.auto.viewPhoto}: ${t.auto.gallery[item.id]}`}
              className="group block h-full w-full overflow-hidden rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-red-400 dark:focus-visible:ring-offset-zinc-950"
            >
              <SmartImage
                src={item.src}
                alt=""
                wrapperClassName="h-full w-full"
                className="absolute inset-0 h-full w-full object-cover duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                style={{ objectPosition: item.focus, transitionProperty: 'opacity, transform' }}
              />
            </button>
          </li>
        ))}
      </ul>

      <Modal
        open={photo !== null}
        onClose={() => setIndex(null)}
        title={photo ? t.auto.gallery[photo.id] : ''}
        className="max-w-4xl bg-white/95 dark:bg-zinc-900/95"
      >
        {photo && index !== null && (
          <div onKeyDown={onKeyDown}>
            <SmartImage
              key={photo.id}
              src={photo.src}
              alt={t.auto.gallery[photo.id]}
              wrapperClassName="mt-5 h-[58vh] overflow-hidden rounded-2xl"
              className="h-full w-full object-contain"
            />
            <div className="mt-4 flex items-center justify-between gap-3">
              <button type="button" onClick={() => step(-1)} aria-label={t.auto.prevPhoto} className={BTN_SECONDARY}>
                <ChevronLeft className="h-4 w-4" aria-hidden />
              </button>
              <p aria-live="polite" className={cn('text-sm tabular-nums', MUTED)}>
                {index + 1} / {AUTO_GALLERY.length}
              </p>
              <button type="button" onClick={() => step(1)} aria-label={t.auto.nextPhoto} className={BTN_SECONDARY}>
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
