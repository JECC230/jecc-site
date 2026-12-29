'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { DOCK_LINKS, NAV_ITEMS } from '@/lib/data';
import { useLanguage } from '@/app/providers';
import { stripLocale } from '@/lib/locale';
import { CloseIcon, OrbitIcon } from './ui/icons';

// Floating button with the accounts that match the page: music on /dj/, the car
// channels on /car/, and so on.
export default function SocialDock() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const page = NAV_ITEMS.find((item) => item.id === stripLocale(pathname).split('/')[1])?.id ?? 'hero';

  // It stays mounted across pages: close it, so the icons never swap in place.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    window.addEventListener('mousedown', onClick);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    // On phones the bottom tab bar owns the bottom edge, so the dock sits above
    // it on the right; from md up it returns to bottom-center.
    <div
      ref={ref}
      className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end md:bottom-6 md:left-1/2 md:right-auto md:-translate-x-1/2 md:items-center"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="glass-panel mb-3 flex items-center gap-1 rounded-full bg-white/90 px-2 py-2 dark:bg-zinc-900/90"
          >
            <span className="pl-2 pr-1 text-xs font-semibold text-zinc-700 dark:text-zinc-200">{t.dock.groups[page]}</span>
            {DOCK_LINKS[page].map((social, i) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${social.platform}: ${social.handle}`}
                  title={`${social.platform}: ${social.handle}`}
                  initial={{ opacity: 0, y: 8, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 transition-colors hover:text-red-700 dark:text-zinc-300 dark:hover:text-red-400"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.92 }}
        aria-label={open ? t.dock.close : t.dock.open}
        aria-expanded={open}
        className="glass-panel flex h-12 w-12 items-center justify-center rounded-full text-zinc-700 shadow-glow dark:text-zinc-200"
      >
        <motion.span
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-center"
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <OrbitIcon className="h-5 w-5" />}
        </motion.span>
      </motion.button>
    </div>
  );
}
