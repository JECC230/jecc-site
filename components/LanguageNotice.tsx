'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/app/providers';
import { dictionaries } from '@/lib/i18n';
import { HTML_LANG } from '@/lib/locale';
import { LANG_KEY, rememberLang, useLanguageSwitch } from '@/lib/useLanguageSwitch';
import { CloseIcon } from './ui/icons';

// On English pages, offers the Spanish version to visitors who read Spanish. It
// never redirects: search engines have to be able to reach both versions. It
// scrolls away with the page, and dismissing it counts as choosing English.
export default function LanguageNotice() {
  const { lang } = useLanguage();
  const switchTo = useLanguageSwitch();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (lang !== 'en') return;
    let chosen: string | null = null;
    try {
      chosen = window.localStorage.getItem(LANG_KEY);
    } catch {
      // Storage blocked: go by the browser's language.
    }
    setShow((chosen ?? window.navigator.language ?? '').toLowerCase().startsWith('es'));
  }, [lang]);

  if (!show) return null;

  // The visitor reads Spanish, so this is always in Spanish.
  const t = dictionaries.es;

  return (
    <aside
      lang={HTML_LANG.es}
      aria-label={t.langToggle.label}
      className="absolute left-4 top-4 z-40 flex h-[46px] animate-fade-up items-center rounded-full border border-black/10 bg-white/90 pl-4 pr-1 text-sm font-semibold backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/90 md:left-1/2 md:top-[4.5rem] md:h-10 md:-ml-[5.75rem]"
    >
      <a {...switchTo('es')} hrefLang={HTML_LANG.es} className="inline-flex items-center gap-1.5 whitespace-nowrap py-2 text-red-700 underline-offset-4 hover:underline dark:text-red-400">
        {t.langToggle.notice}
        <ArrowRight className="hidden h-4 w-4 md:block" aria-hidden />
      </a>
      <button
        type="button"
        onClick={() => {
          rememberLang('en');
          setShow(false);
        }}
        aria-label={t.langToggle.dismiss}
        className="ml-1 flex h-8 w-8 items-center justify-center rounded-full text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
      >
        <CloseIcon className="h-4 w-4" />
      </button>
    </aside>
  );
}
