#!/usr/bin/env node
// Pulls the latest public content into lib/latest-content.json so the static
// export can show it without a backend. Run by .github/workflows/update-content.yml
// every 12 hours; safe to run locally with `node scripts/fetch-content.js`.
//
// The file is only rewritten when the content itself changed, so the workflow
// doesn't make an empty commit (and a redeploy) on every run.

const fs = require('node:fs/promises');
const path = require('node:path');

const OUTPUT = path.join(__dirname, '..', 'lib', 'latest-content.json');
// JECC's three channels; every video is tagged with the side it came from.
// (@jecc23 is the main channel, not the auto-generated "Jecc - Topic" one.)
// Each channel gets a fixed quota: the music channel uploads far more often,
// so a plain newest-first cut would push the others off the page.
const YOUTUBE_CHANNELS = [
  { id: 'UCxTfstFlt1ngDzGIXHsf_uw', category: 'music', take: 4 }, // @jecc23
  { id: 'UCLIfsm2L1TnGnuyk4UxzT_w', category: 'auto', take: 2 }, // @jecc_23
  { id: 'UC8F4BHddnyxxVTX6kYK5SAg', category: 'sneakers', take: 4 }, // @vitecours2454
];

const byNewest = (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt);

const decodeEntities = (s) =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&amp;/g, '&');

// The site renders no OS emoji (Lucide icons only), so strip them — and the
// #hashtags YouTube titles carry — from titles.
const cleanTitle = (s) =>
  s
    .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}\u{2060}]/gu, '')
    .replace(/(^|\s)#[\p{L}\p{N}_]+/gu, '$1')
    .replace(/\s+([:,.|])/g, (_, mark) => (mark === '|' ? ' |' : mark))
    .replace(/(\|\s*){2,}/g, '| ')
    .replace(/\s*-+\s*\|/g, ' |')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s|]+/, '')
    // Separators left dangling at the end, as in "Pool party | JECC |".
    .replace(/[\s|\\-]+$/, '')
    .trim();

// Car titles use hashtags as words ("los coilovers en mi #350z"). Keep those,
// without the #, and leave the ones tacked on at the end for cleanTitle to drop.
const LINKING_WORD = /^(a|al|con|de|del|el|en|la|las|lo|los|mi|mis|tu|tus|su|un|una|the|my|with|of)$/iu;
const inlineHashtags = (s) => {
  const words = s.split(/\s+/);
  return words
    .map((word, i) => {
      if (!/^#[\p{L}\p{N}_]+\p{P}*$/u.test(word)) return word;
      const inSentence = i === 0 || /\p{P}$/u.test(word) || LINKING_WORD.test(words[i - 1]) || /^\p{L}/u.test(words[i + 1] ?? '');
      return inSentence ? word.slice(1).replace(/^(3[57]0)z\b/i, '$1Z') : word;
    })
    .join(' ');
};
const hashtagsOf = (title) => [...new Set((title.match(/#[\p{L}\p{N}_]+/gu) ?? []).map((word) => word.slice(1).toLowerCase()))];
const titleFor = (category, title) => cleanTitle(category === 'auto' ? inlineHashtags(title) : title);

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decodeEntities(m[1].trim()) : '';
};

const attr = (xml, name, attribute) => {
  const m = xml.match(new RegExp(`<${name}[^>]*\\s${attribute}="([^"]*)"`));
  return m ? decodeEntities(m[1]) : '';
};

// ---------------------------------------------------------------------------
// Sources. Each receives its previous items and returns the new array.
// YouTube items: { id, title, url, category, kind, thumbnail, publishedAt }.
// ---------------------------------------------------------------------------
async function fetchChannel({ id: channelId, category, take }) {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
  if (!res.ok) throw new Error(`YouTube RSS for ${category} responded ${res.status}`);
  const xml = await res.text();

  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  return entries
    .map((entry) => {
      const id = tag(entry, 'yt:videoId');
      const url = attr(entry, 'link', 'href') || `https://www.youtube.com/watch?v=${id}`;
      return {
        id,
        title: titleFor(category, tag(entry, 'title')),
        url,
        category,
        kind: url.includes('/shorts/') ? 'short' : 'video',
        // The feed's thumbnail is the 480x360 hqdefault frame.
        thumbnail: attr(entry, 'media:thumbnail', 'url') || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        publishedAt: tag(entry, 'published'),
      };
    })
    .sort(byNewest)
    .slice(0, take);
}

// Takes each channel's quota, then merges them newest first. A channel whose
// feed fails keeps its last good videos (from `previous`) so one outage
// doesn't drop a whole side.
async function fetchYouTube(previous = []) {
  const perChannel = await Promise.all(
    YOUTUBE_CHANNELS.map((channel) =>
      fetchChannel(channel).catch((err) => {
        console.warn(`[fetch-content] youtube/${channel.category} failed: ${err.message}`);
        return previous.filter((video) => video.category === channel.category);
      })
    )
  );
  return perChannel.flat().sort(byNewest);
}

// Whether a video that a channel listing left out is still public. YouTube
// sometimes skips a few while paging, so only drop one when it says so: private
// or deleted (oEmbed), or unlisted (the video's page). No answer means keep it.
async function isStillPublic(id) {
  try {
    const video = encodeURIComponent(`https://www.youtube.com/watch?v=${id}`);
    const { status } = await fetch(`https://www.youtube.com/oembed?format=json&url=${video}`);
    if ([400, 401, 403, 404].includes(status)) return false;
    const html = await (await fetch(`https://www.youtube.com/watch?v=${id}`)).text();
    return !html.includes('"isUnlisted":true');
  } catch {
    return true;
  }
}

// Public YouTube playlists. The RSS feeds stop at 15 videos, so these read the
// playlist's own page, 100 at a time. That page has no dates: they come from the
// previous run, then the RSS feed, then the video's own page.
const MAX_PLAYLIST_PAGES = 20;

function* findAll(node, key) {
  if (!node || typeof node !== 'object') return;
  for (const [k, value] of Object.entries(node)) {
    if (k === key) yield value;
    yield* findAll(value, key);
  }
}

const MONTHS = {
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
  enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, octubre: 10, noviembre: 11, diciembre: 12,
};

// The recording date a description states, as 'YYYY-MM-DD', or null. Only reads
// lines that talk about a recording or a date, such as "Recorded: 2026-10-02",
// "Recorded on October 2, 2026" or "Grabado el 2 de octubre de 2026". Slashed
// dates are skipped: 02/10 could be either month.
function parseRecordingDate(description) {
  for (const line of description.toLowerCase().split('\n')) {
    if (!/\b(recorded|recording|grabad[oa]|grabación|fecha|date)\b/u.test(line)) continue;
    const iso = line.match(/\b(20\d\d)-(\d\d)-(\d\d)\b/);
    const es = line.match(/\b(\d{1,2}) de (\p{L}+) (?:de |del )?(20\d\d)\b/u);
    const en = line.match(/\b(\p{L}+) (\d{1,2})(?:st|nd|rd|th)?,? (20\d\d)\b/u);
    const [year, month, day] = iso
      ? [iso[1], iso[2], iso[3]]
      : es && MONTHS[es[2]]
        ? [es[3], MONTHS[es[2]], es[1]]
        : en && MONTHS[en[1]]
          ? [en[3], MONTHS[en[1]], en[2]]
          : [];
    if (!year) continue;
    const date = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const parsed = new Date(`${date}T00:00:00Z`);
    if (!Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date)) return date;
  }
  return null;
}

// { publishedAt, recordedAt? } from the video's own page, or null.
async function fetchVideoDates(id) {
  const html = await (await fetch(`https://www.youtube.com/watch?v=${id}`)).text();
  const published = html.match(/"publishDate":"([^"]+)"/)?.[1];
  if (!published || Number.isNaN(Date.parse(published))) return null;
  const description = html.match(/"shortDescription":("(?:[^"\\]|\\.)*")/)?.[1];
  const recordedAt = description ? parseRecordingDate(JSON.parse(description)) : null;
  return { publishedAt: new Date(published).toISOString(), ...(recordedAt && { recordedAt }) };
}

// The next 100 videos of a playlist, asked for the way the page itself does when
// it is scrolled to the end.
async function fetchNextPage(token, { key, clientVersion }) {
  const res = await fetch(`https://www.youtube.com/youtubei/v1/browse?key=${key}&prettyPrint=false`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ context: { client: { clientName: 'WEB', clientVersion, hl: 'es' } }, continuation: token }),
  });
  if (!res.ok) throw new Error(`next page responded ${res.status}`);
  return res.json();
}

const nextPageToken = (data) => {
  for (const key of ['continuationItemRenderer', 'continuationItemViewModel']) {
    for (const item of findAll(data, key)) {
      for (const command of findAll(item, 'continuationCommand')) if (command.token) return command.token;
    }
  }
  return null;
};

// Returns [{ id, title, publishedAt, recordedAt? }], newest first. The RSS feed
// has no recording dates, so `recordings` reads each new video's page instead.
// Known videos are not read again: to pick up a date added to a description
// later, delete that video from latest-content.json and run this script.
// `wholeChannel` is for lists YouTube keeps itself, where a missing video is
// more likely a glitch than someone taking it out.
async function fetchPlaylist(playlistId, previous, { channel = YOUTUBE_CHANNELS[0], recordings = false, wholeChannel = false } = {}) {
  const res = await fetch(`https://www.youtube.com/playlist?list=${playlistId}&hl=es`);
  if (!res.ok) throw new Error(`playlist responded ${res.status}`);
  const html = await res.text();
  const json = html.match(/ytInitialData = (\{[\s\S]*?\});<\/script>/)?.[1];
  if (!json) throw new Error('playlist page has no data');

  const listed = new Map();
  const add = (id, title) => {
    const clean = titleFor(channel.category, title ?? '');
    if (!id || !clean) return;
    // The car page sorts videos by what they are about, and the hashtags that
    // cleanTitle drops often say it.
    const tags = channel.category === 'auto' ? hashtagsOf(title) : [];
    listed.set(id, { title: clean, ...(tags.length > 0 && { tags }) });
  };
  const read = (data) => {
    for (const short of findAll(data, 'shortsLockupViewModel')) {
      add(short.onTap?.innertubeCommand?.reelWatchEndpoint?.videoId, short.overlayMetadata?.primaryText?.content);
    }
    for (const video of findAll(data, 'lockupViewModel')) {
      if (video.contentType === 'LOCKUP_CONTENT_TYPE_VIDEO') add(video.contentId, video.metadata?.lockupMetadataViewModel?.title?.content);
    }
    return nextPageToken(data);
  };

  let token = read(JSON.parse(json));
  const client = {
    key: html.match(/"INNERTUBE_API_KEY":"([^"]+)"/)?.[1],
    clientVersion: html.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/)?.[1],
  };
  try {
    for (let page = 1; token && page < MAX_PLAYLIST_PAGES; page++) {
      const size = listed.size;
      token = read(await fetchNextPage(token, client));
      if (listed.size === size) break;
    }
  } catch (err) {
    console.warn(`[fetch-content] ${playlistId} stopped at ${listed.size} videos: ${err.message}`);
  }
  // An empty list means the page changed or was blocked, not that every video
  // was removed: throw so the caller keeps the last good data.
  if (listed.size === 0) throw new Error('playlist came back empty');

  const dates = new Map(
    previous.map(({ id, publishedAt, recordedAt }) => [id, { publishedAt, ...(recordedAt && { recordedAt }) }])
  );
  if (!recordings && [...listed.keys()].some((id) => !dates.has(id))) {
    const recent = await fetchChannel({ ...channel, take: Infinity }).catch(() => []);
    for (const video of recent) if (!dates.has(video.id)) dates.set(video.id, { publishedAt: new Date(video.publishedAt).toISOString() });
  }

  const missing = [...listed.keys()].filter((id) => !dates.has(id));
  for (let i = 0; i < missing.length; i += 5) {
    await Promise.all(
      missing.slice(i, i + 5).map(async (id) => {
        const found = await fetchVideoDates(id).catch(() => null);
        if (found) dates.set(id, found);
        else console.warn(`[fetch-content] no date for ${id}; retrying next run`);
      })
    );
  }

  const videos = [...listed].filter(([id]) => dates.has(id)).map(([id, video]) => ({ id, ...video, ...dates.get(id) }));
  // A token left over means the list was cut short: keep the videos already known.
  const absent = previous.filter((video) => !listed.has(video.id));
  if (token) videos.push(...absent);
  else if (wholeChannel) {
    for (let i = 0; i < absent.length; i += 5) {
      const batch = absent.slice(i, i + 5);
      const keep = await Promise.all(batch.map(({ id }) => isStillPublic(id)));
      videos.push(...batch.filter((_, n) => keep[n]));
    }
  }
  return videos.sort((a, b) => byNewest(a, b) || a.id.localeCompare(b.id));
}

// Every Short on the DJ channel: YouTube keeps them in a playlist with the
// channel's id, with UUSH instead of UC.
const fetchDjShorts = (previous = []) => fetchPlaylist(YOUTUBE_CHANNELS[0].id.replace(/^UC/, 'UUSH'), previous, { wholeChannel: true });

// Long sets, tagged by the playlist they sit in. To move a set between "Live
// Set" and "Studio Set" on the site, move it between the playlists on YouTube.
const DJ_SET_PLAYLISTS = [
  { set: 'live', id: 'PLL-HMWsphupI' },
  { set: 'studio', id: 'PLfsTG5lMC8HsIx5xBJ9Pjd5O-EHscekAk' },
];

// Items: { id, title, publishedAt, recordedAt?, set }. A playlist that fails keeps its last
// good videos without holding back the other one.
async function fetchDjSets(previous = []) {
  const perPlaylist = await Promise.all(
    DJ_SET_PLAYLISTS.map(async ({ set, id }) => {
      const known = previous.filter((video) => video.set === set);
      try {
        return (await fetchPlaylist(id, known, { recordings: true })).map((video) => ({ ...video, set }));
      } catch (err) {
        console.warn(`[fetch-content] djSets/${set} failed: ${err.message}`);
        return known;
      }
    })
  );
  return perPlaylist.flat();
}

// Everything on the car channel: { id, title, tags?, publishedAt, kind }, newest first.
// The Shorts playlist (UUSH) stops at 100, so read all the uploads (UU), which
// page to the end, and use the long-videos playlist (UULF) to tell them apart.
async function fetchAutoVideos(previous = []) {
  const channel = YOUTUBE_CHANNELS[1];
  const playlist = (prefix) => channel.id.replace(/^UC/, prefix);
  const uploads = await fetchPlaylist(playlist('UU'), previous, { channel, wholeChannel: true });

  const kinds = new Map(previous.map((video) => [video.id, video.kind]));
  try {
    const long = new Set((await fetchPlaylist(playlist('UULF'), uploads, { channel })).map((video) => video.id));
    for (const { id } of uploads) kinds.set(id, long.has(id) ? 'video' : 'short');
  } catch (err) {
    console.warn(`[fetch-content] autoVideos/long failed: ${err.message}`);
  }
  // A new upload whose format is still unknown waits for the next run.
  return uploads.filter(({ id }) => kinds.has(id)).map((video) => ({ ...video, kind: kinds.get(video.id) }));
}

// Instagram and TikTok don't expose public feeds; both need an app token
// (Instagram Graph API / TikTok Display API) stored as a repository secret.
// Implement and add to SOURCES when the token exists.
async function fetchInstagram() {
  return [];
}

async function fetchTikTok() {
  return [];
}

// The hub's feed is the first thing YouTube refuses to GitHub (503). The full
// lists come from another page, so top it up with anything newer they found.
function topUpFeed({ youtube, djShorts, djSets, autoVideos }) {
  const full = {
    music: [...djSets.map((video) => ({ ...video, kind: 'video' })), ...djShorts.map((video) => ({ ...video, kind: 'short' }))],
    auto: autoVideos,
  };
  return YOUTUBE_CHANNELS.flatMap(({ category, take }) => {
    const shown = youtube.filter((video) => video.category === category);
    const newest = Math.max(0, ...shown.map((video) => Date.parse(video.publishedAt)));
    const known = new Set(shown.map((video) => video.id));
    const added = (full[category] ?? [])
      .filter((video) => !known.has(video.id) && Date.parse(video.publishedAt) > newest)
      .map(({ id, title, kind, publishedAt }) => ({
        id,
        title,
        url: kind === 'short' ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`,
        category,
        kind,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        publishedAt,
      }));
    return [...shown, ...added].sort(byNewest).slice(0, take);
  }).sort(byNewest);
}

const SOURCES = {
  youtube: fetchYouTube,
  djShorts: fetchDjShorts,
  djSets: fetchDjSets,
  autoVideos: fetchAutoVideos,
  instagram: fetchInstagram,
  tiktok: fetchTikTok,
};

async function readCurrent() {
  try {
    return JSON.parse(await fs.readFile(OUTPUT, 'utf8'));
  } catch {
    return null;
  }
}

async function main() {
  const current = await readCurrent();
  const next = {};

  for (const [name, fetcher] of Object.entries(SOURCES)) {
    try {
      next[name] = await fetcher(current?.[name] ?? []);
    } catch (err) {
      // Keep the last good data for a source that failed rather than wiping it.
      console.warn(`[fetch-content] ${name} failed: ${err.message}`);
      next[name] = current?.[name] ?? [];
    }
  }

  next.youtube = topUpFeed(next);

  const changed = Object.keys(SOURCES).some(
    (name) => JSON.stringify(next[name]) !== JSON.stringify(current?.[name] ?? null)
  );

  if (!changed) {
    console.log('[fetch-content] No changes.');
    return;
  }

  const output = { updatedAt: new Date().toISOString(), ...next };
  await fs.writeFile(OUTPUT, `${JSON.stringify(output, null, 2)}\n`);
  console.log(`[fetch-content] Wrote ${path.relative(process.cwd(), OUTPUT)} (${next.youtube.length} videos, ${next.djShorts.length} DJ shorts, ${next.djSets.length} DJ sets, ${next.autoVideos.length} car videos).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
