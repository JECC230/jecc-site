import type { Lang } from './i18n';

// English lives at the root and Spanish under /es/, each page at the same path:
// /dj/ and /es/dj/. Links are written without the prefix ('/dj') and get it from
// components/ui/LocaleLink.tsx.
export const HTML_LANG = { en: 'en', es: 'es-MX' } as const satisfies Record<Lang, string>;

export const localePath = (path: string, lang: Lang) => (lang === 'es' ? `/es${path}` : path);

// '/es/dj/' -> '/dj/', '/es' -> '/', '/dj/' -> '/dj/'.
export const stripLocale = (pathname: string) => pathname.replace(/^\/es(?=\/|$)/, '') || '/';
