'use client';

import { Mail } from 'lucide-react';
import { DJ_GEAR, SITE } from '@/lib/data';
import { RIDER } from '@/lib/epk';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import Modal from '../ui/Modal';
import { BTN_PRIMARY, LABEL, MUTED } from './styles';

// Booking + technical rider. Like the contact form, it sends nothing itself:
// the button opens the visitor's mail app with the questions already laid out.
export default function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const body = t.epk.booking.emailFields.map((field) => `${field}: `).join('\n');
  const mailto = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(t.epk.booking.emailSubject)}&body=${encodeURIComponent(body)}`;

  const rider = [
    { label: t.epk.booking.players, value: RIDER.players },
    { label: t.epk.booking.mixer, value: RIDER.mixer },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t.epk.booking.title}
      description={t.epk.booking.body}
      className="max-w-lg bg-white/95 dark:bg-zinc-900/95"
    >
      <h3 className="mt-6 text-sm font-semibold">{t.epk.booking.riderTitle}</h3>
      <dl className="mt-3 divide-y divide-black/10 text-sm dark:divide-white/10">
        {rider.map((row) => (
          <div key={row.label} className="flex justify-between gap-4 py-2.5">
            <dt className={MUTED}>{row.label}</dt>
            <dd className="text-right font-semibold">{row.value}</dd>
          </div>
        ))}
      </dl>

      <p className={cn('mt-4', LABEL)}>{t.epk.booking.experience}</p>
      <ul className={cn('mt-2 list-disc space-y-1 pl-5 text-sm', MUTED)}>
        {DJ_GEAR.map((gear) => (
          <li key={gear}>{gear}</li>
        ))}
      </ul>
      <p className={cn('mt-4 text-sm', MUTED)}>{t.epk.booking.riderNote}</p>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
        <a href={mailto} className={BTN_PRIMARY}>
          <Mail className="h-4 w-4" aria-hidden />
          {t.epk.booking.send}
        </a>
        <span className={cn('select-all text-sm', MUTED)}>{SITE.contactEmail}</span>
      </div>
    </Modal>
  );
}
