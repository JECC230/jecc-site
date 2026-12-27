// Every upload on the car channel (@JECC_23), newest first. Kept out of
// lib/videos.ts and read only by the /car/ server page, which passes it down as a
// prop: the list is long, and this way no other page downloads it.

import latest from './latest-content.json';
import type { Video } from './videos';

export const AUTO_VIDEOS: Video[] = latest.autoVideos.map(({ id, title, publishedAt, kind }) => ({
  id,
  title,
  publishedAt,
  url: kind === 'video' ? `https://www.youtube.com/watch?v=${id}` : `https://www.youtube.com/shorts/${id}`,
  category: 'auto',
  kind: kind === 'video' ? 'video' : 'short',
}));
