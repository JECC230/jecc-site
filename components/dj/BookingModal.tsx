'use client';

import { Mail } from 'lucide-react';
import { DJ_GEAR, SITE } from '@/lib/data';
import { RIDER_SETUPS, type RiderSetupId } from '@/lib/epk';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import Modal from '../ui/Modal';
import RiderSelector from './RiderSelector';
import { BTN_PRIMARY, LABEL, MUTED } from './styles';

// Booking + technical rider. Like the contact form, it sends nothing itself:
// the button opens the visitor's mail app with the questions already laid out.
export default function BookingModal({
  open,
  onClose,
  setup,
  onSetupChange,
}: {
  open: boolean;
  onClose: () => void;
  setup: RiderSetupId;
  onSetupChange: (id: RiderSetupId) => void;
}) {
  const { t } = useLanguage();
  const chosen = RIDER_SETUPS.find((option) => option.id === setup) ?? RIDER_SETUPS[0];
  const status = chosen.preferred ? t.epk.rider.preferred : t.epk.rider.accepted;
  // mailto bodies use CRLF line breaks (RFC 6068).
  const body = [
    `${t.epk.booking.emailSetup}: ${chosen.name} (${status})`,
    ...t.epk.booking.emailFields.map((field) => `${field}: `),
  ].join('\r\n');
  const mailto = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(t.epk.booking.emailSubject)}&body=${encodeURIComponent(body)}`;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t.epk.booking.title}
      description={t.epk.booking.body}
      className="max-w-xl bg-white/95 dark:bg-zinc-900/95"
    >
      <RiderSelector value={setup} onChange={onSetupChange} className="mt-6" />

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
