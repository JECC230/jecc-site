// Videos for the hub and /dj/. lib/latest-content.json is rewritten by
// scripts/fetch-content.js on a 12-hour GitHub Actions schedule, which then
// redeploys the static export; LIVE_SETS (lib/data.ts) is curated by hand.

import latest from './latest-content.json';
import { LIVE_SETS, type TracklistEntry } from './data';

// The two builds (ids from CARS in lib/data.ts), or anything else.
export type VideoCar = 'vq35de-2003' | 'vq35hr-2007' | 'other';

export type Video = {
  id: string;
  title: string;
  url: string;
  category: 'music' | 'auto' | 'sneakers';
  kind: 'video' | 'short';
  // Long DJ sets only: played for a crowd, or recorded in the studio.
  set?: 'live' | 'studio';
  // Car channel only.
  car?: VideoCar;
  publishedAt: string;
  tracklist?: TracklistEntry[];
};

const CATEGORIES = ['music', 'auto', 'sneakers'] as const;

const FEED: Video[] = latest.youtube.map(({ id, title, url, category, kind, publishedAt }) => ({
  id,
  title,
  url,
  category: CATEGORIES.find((known) => known === category) ?? 'music',
  kind: kind === 'short' ? 'short' : 'video',
  publishedAt,
}));

// In turns: the newest video of each channel, then the second of each, and so
// on. By date alone the sneaker channel, which uploads least, would never make
// the first rows.
const turn = (video: Video) => FEED.filter((other) => other.category === video.category).indexOf(video);
export const LATEST_VIDEOS: Video[] = [...FEED].sort((a, b) => turn(a) - turn(b) || Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

const FEATURED_SETS: Video[] = LIVE_SETS.map((set) => ({
  id: set.youtubeId,
  title: set.title,
  url: `https://www.youtube.com/watch?v=${set.youtubeId}`,
  category: 'music',
  kind: 'video',
  // Midday, so the calendar day survives the time zone offset below.
  publishedAt: `${set.date}T18:00:00Z`,
  tracklist: set.tracklist,
}));

const DJ_SHORTS: Video[] = latest.djShorts.map((short) => ({
  ...short,
  url: `https://www.youtube.com/shorts/${short.id}`,
  category: 'music',
  kind: 'short',
}));

// Long sets from the Live and Studio playlists on YouTube.
// The date shown is the night it was recorded when the description says so, and
// the upload date otherwise.
type DjSet = { id: string; title: string; publishedAt: string; recordedAt?: string; set: string };

const DJ_SETS: Video[] = (latest.djSets as DjSet[]).map(({ id, title, publishedAt, recordedAt, set }) => ({
  id,
  title,
  // Midday, so the calendar day survives the time zone offset below.
  publishedAt: recordedAt ? `${recordedAt}T18:00:00Z` : publishedAt,
  url: `https://www.youtube.com/watch?v=${id}`,
  category: 'music',
  kind: 'video',
  set: set === 'live' ? 'live' : 'studio',
}));

// Music only: every long set, the latest uploads and every Short on the DJ
// channel. Full recordings first, newest first within each format. A video in
// several lists shows once, keeping details only one of them has (tracklist,
// live or studio).
const merged = new Map<string, Video>();
for (const video of [...FEATURED_SETS, ...LATEST_VIDEOS.filter((v) => v.category === 'music'), ...DJ_SHORTS, ...DJ_SETS]) {
  merged.set(video.id, { ...merged.get(video.id), ...video });
}

export const DJ_VIDEOS: Video[] = [...merged.values()].sort((a, b) =>
  a.kind === b.kind ? Date.parse(b.publishedAt) - Date.parse(a.publishedAt) : a.kind === 'video' ? -1 : 1
);

const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'],
} as const;

// Chihuahua has been fixed at UTC-6 with no DST since 2022.
const SITE_UTC_OFFSET_HOURS = -6;

// Deterministic on purpose: toLocaleDateString() uses the runtime's timezone
// and ICU data, so the static HTML (built in UTC on GitHub Actions) and the
// visitor's browser could print different days — React #418 on hydrate.
// Pinning the offset and the month names makes server and client agree.
export function formatVideoDate(iso: string, lang: 'en' | 'es') {
  const d = new Date(new Date(iso).getTime() + SITE_UTC_OFFSET_HOURS * 3_600_000);
  const day = d.getUTCDate();
  const month = MONTHS[lang][d.getUTCMonth()];
  const year = d.getUTCFullYear();
  return lang === 'es' ? `${day} ${month} ${year}` : `${month} ${day}, ${year}`;
}
