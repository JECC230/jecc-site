'use client';

import { useLanguage } from '@/app/providers';
import { LANGS } from '@/lib/i18n';
import { HTML_LANG } from '@/lib/locale';
import { useLanguageSwitch } from '@/lib/useLanguageSwitch';
import { cn } from '@/lib/utils';

export default function LanguageToggle() {
  const { lang, t } = useLanguage();
  const switchTo = useLanguageSwitch();

  return (
    <div
      role="group"
      aria-label={t.langToggle.label}
      className="flex items-center rounded-full border border-black/5 bg-white/70 p-0.5 text-xs font-semibold uppercase tracking-wide dark:border-white/10 dark:bg-white/[0.06]"
    >
      {LANGS.map((l) => (
        <a
          key={l}
          {...switchTo(l)}
          hrefLang={HTML_LANG[l]}
          aria-current={lang === l ? 'true' : undefined}
          className={cn(
            'rounded-full px-2.5 py-1 transition-colors',
            lang === l
              ? 'bg-zinc-900 text-white dark:bg-white dark:text-black'
              : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
          )}
        >
          {l}
        </a>
      ))}
    </div>
  );
}
