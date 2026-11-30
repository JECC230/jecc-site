import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const BASE_URL = 'https://info.jecc.mx';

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
  const lastModified = new Date();
  return ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
