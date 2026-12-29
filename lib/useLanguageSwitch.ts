import type { MouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import { PAGES } from './seo';
import { localePath, stripLocale } from './locale';
import type { Lang } from './i18n';

// The visitor's explicit choice. Only LanguageNotice reads it: nothing redirects.
export const LANG_KEY = 'jecc-lang';

export function rememberLang(lang: Lang) {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Storage blocked: the choice just isn't remembered.
  }
}

const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

// Props for a plain <a> to this same page in another language. Each language has
// its own root layout, so switching is a full page load.
export function useLanguageSwitch() {
  const path = withSlash(stripLocale(usePathname()));
  // On the 404 there is no equivalent page: go to that language's hub.
  const known = Object.values(PAGES).some((page) => page.path === path) ? path : '/';

  return (lang: Lang) => ({
    href: localePath(known, lang),
    onClick: (e: MouseEvent<HTMLAnchorElement>) => {
      // Stay on the section the visitor is at, e.g. /dj/#epk.
      e.currentTarget.hash = window.location.hash;
      rememberLang(lang);
    },
  });
}
