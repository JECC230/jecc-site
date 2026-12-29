import type { MetadataRoute } from 'next';
import latestContent from '@/lib/latest-content.json';
import { LANGS } from '@/lib/i18n';
import { localePath } from '@/lib/locale';
import { absoluteUrl, languageAlternates } from '@/lib/seo';

export const dynamic = 'force-static';

// `trailingSlash: true` in next.config.mjs makes the slash-terminated URL the
// canonical one, so list those to avoid a redirect hop for crawlers.
const ROUTES: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/tech/', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/dj/', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/car/', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/media/', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/contact/', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/privacy/', priority: 0.3, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return LANGS.flatMap((lang) =>
    ROUTES.map(({ path, priority, changeFrequency }) => ({
      url: absoluteUrl(localePath(path, lang)),
      // Only the hub has a real modification date. Stamping the build time on every
      // page would report changes that never happened, and crawlers stop trusting it.
      ...(path === '/' && { lastModified: latestContent.updatedAt }),
      changeFrequency,
      priority,
      alternates: { languages: languageAlternates(path) },
    }))
  );
}
