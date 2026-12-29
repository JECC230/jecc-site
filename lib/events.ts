// Live dates — the single source of truth for /dj/ (upcoming cards, past grid)
// and the "live performances" counter on the home page.
//
// Everything here is baked in at build time (`output: 'export'`), so publishing
// a date means: edit this file, commit, push. Malformed data fails the build
// instead of shipping: see the types below.
//
// HOW TO ADD A PAST EVENT
//   1. Drop the images in public/assets/gigs/, named after venue and month:
//        venue-2027-01.webp         cover, ~900px wide
//        venue-2027-01-flyer.webp   official flyer, ~1200px tall
//        venue-2027-01-02.webp      more gallery photos (-03, -04...), ~1200px
//      Strip photo metadata first: phone photos can carry GPS coordinates.
//   2. Copy an entry of PAST_EVENTS and edit it. Order doesn't matter: the page
//      sorts by date.
//   No cover yet? Use coverImage: '' and the card shows a branded fallback.
//   No confirmed date yet? Keep it out of the list until there is one.
//
// HOW TO ADD AN UPCOMING EVENT
//   Copy the snippet above UPCOMING_EVENTS. A date stops being listed on its
//   own the day after it happens; move it to PAST_EVENTS when you have a cover.

import type { HttpsUrl, ImageSrc } from './data';

// 'YYYY-MM-DD', the local calendar day of the show in Chihuahua.
export type IsoDate = `${number}-${number}-${number}`;

export type PastEvent = {
  id: string;
  title: string;
  date: IsoDate;
  venue: string;
  city: string;
  // Fallback for the card when there is no flyer.
  coverImage: ImageSrc | '';
  // Official flyer, in place of the cover. Cards crop it to 4:5; the modal
  // shows it whole.
  flyerImage?: ImageSrc | '';
  // Which part of the flyer the card keeps, as a CSS object-position. Default:
  // '50% 18%', near the top. '50% 0%' is the very top, '50% 100%' the bottom.
  flyerFocus?: `${number}% ${number}%`;
  // For flyers with text up to the edges: fit all of it in the frame instead.
  flyerWhole?: boolean;
  // Photos from that night. When set, the card opens them in a modal.
  gallery?: { src: ImageSrc; alt: { en: string; es: string } }[];
  // Short clip, aftermovie or photo post from the night.
  recapUrl?: HttpsUrl;
  // Full recording of the set.
  setUrl?: HttpsUrl;
  genres?: string[];
};

export type UpcomingEvent = {
  id: string;
  title: string;
  date: IsoDate;
  venue: string;
  city: string;
  lineup: string[];
  access: 'free' | 'paid';
  // Free text, e.g. '$150 MXN' or '$150 presale / $200 door'.
  priceLabel?: string;
  // The "Buy tickets" button only renders when access is 'paid' AND this is set.
  ticketUrl?: HttpsUrl;
  mapsUrl: HttpsUrl;
  coverImage?: ImageSrc;
  // One string per language, shown under the lineup.
  notes?: { en: string; es: string };
};

// ---------------------------------------------------------------------------
// Upcoming — while the list is empty, the page shows a "no public dates" state
// with a booking button.
//
// Each date hides itself: the browser compares it with today's date in
// Chihuahua, so an event shows through its own day and is gone at midnight.
// It is not moved to PAST_EVENTS: add it there once you have a photo or flyer.
//
// SNIPPET: replace the empty array below with this, keep the entry you need
// and change every value. Required: id, title, date, venue, city, lineup,
// access, mapsUrl. The rest is optional.
//
// export const UPCOMING_EVENTS: UpcomingEvent[] = [
//   {
//     id: 'venue-2027-01-30',
//     title: 'Paid event name',
//     date: '2027-01-30',
//     venue: 'Venue name',
//     city: 'Chihuahua, MX',
//     lineup: ['JECC', 'Another artist'],
//     access: 'paid',
//     priceLabel: '$150 MXN',
//     // Only for paid events. Without it there is no "Buy tickets" button.
//     ticketUrl: 'https://example.com/tickets',
//     // Google Maps > Share > Copy link, or a search URL like this one.
//     mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Venue+name+Chihuahua',
//     coverImage: '/assets/gigs/venue-2027-01-flyer.webp',
//     notes: { en: 'Doors 9 PM', es: 'Puertas 9 PM' },
//   },
//   {
//     id: 'venue-2027-01-31',
//     title: 'Free event name',
//     date: '2027-01-31',
//     venue: 'Venue name',
//     city: 'Chihuahua, MX',
//     lineup: ['JECC'],
//     access: 'free',
//     mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Venue+name+Chihuahua',
//   },
// ];
// ---------------------------------------------------------------------------
export const UPCOMING_EVENTS: UpcomingEvent[] = [];

// ---------------------------------------------------------------------------
// Past — recovered from the public MavelPoint gallery (dates, venues, photos)
// and the video descriptions on @jecc23. Open questions for each entry are
// tracked in docs/mavelpoint-migration.md.
// ---------------------------------------------------------------------------
export const PAST_EVENTS: PastEvent[] = [
  {
    id: 'el-camino-2026-12-26',
    title: 'Winter Lotus Fest',
    date: '2026-12-26',
    venue: 'Mezcalería El Camino',
    city: 'Chihuahua, MX',
    coverImage: '',
    flyerImage: '/assets/gigs/el-camino-2026-12-flyer.webp',
    flyerWhole: true,
  },
  {
    id: 'panorama-azotea-2026-11-15',
    title: 'Le Prof B2B JECC',
    date: '2026-11-15',
    venue: 'Panorama Azotea',
    city: 'Chihuahua, MX',
    coverImage: '/assets/gigs/panorama-azotea-2026-11.webp',
    flyerImage: '/assets/gigs/panorama-azotea-2026-11-flyer.webp',
    gallery: [
      { src: '/assets/gigs/panorama-azotea-2026-11.webp', alt: { en: 'Le Prof and JECC mixing B2B under red lights', es: 'Le Prof y JECC mezclando B2B bajo luces rojas' } },
      { src: '/assets/gigs/panorama-azotea-2026-11-02.webp', alt: { en: 'Le Prof and JECC in the rooftop booth at dusk', es: 'Le Prof y JECC en la cabina de la azotea al atardecer' } },
      { src: '/assets/gigs/panorama-azotea-2026-11-03.webp', alt: { en: 'JECC mixing in the rooftop booth', es: 'JECC mezclando en la cabina de la azotea' } },
    ],
    recapUrl: 'https://www.youtube.com/shorts/6i_buNnrZAM',
    genres: ['House'],
  },
  {
    id: 'local-8-2026-10-02',
    title: 'Good Kid Louis Release Party',
    date: '2026-10-02',
    venue: 'Local 8 Speakeasy',
    city: 'Chihuahua, MX',
    coverImage: '',
    flyerImage: '/assets/gigs/local-8-good-kid-louis-flyer.webp',
    flyerFocus: '50% 10%',
    setUrl: 'https://www.youtube.com/watch?v=6JzkoivjePk',
  },
  {
    id: 'local-8-2026-09-19',
    title: 'You Are The Music',
    date: '2026-09-19',
    venue: 'Local 8 Speakeasy',
    city: 'Chihuahua, MX',
    coverImage: '',
    flyerImage: '/assets/gigs/local-8-you-are-the-music-flyer.webp',
    flyerFocus: '50% 0%',
    setUrl: 'https://www.youtube.com/watch?v=5PxfhA5dXy4',
  },
  {
    id: 'epicentro-foro-2026-09-10',
    title: 'Open Decks',
    date: '2026-09-10',
    venue: 'Epicentro Foro',
    city: 'Chihuahua, MX',
    coverImage: '/assets/gigs/epicentro-foro-2026-09.webp',
    flyerImage: '/assets/gigs/epicentro-foro-2026-09-flyer.webp',
    gallery: [
      { src: '/assets/gigs/epicentro-foro-2026-09.webp', alt: { en: 'JECC behind the decks at Open Decks', es: 'JECC en la cabina durante Open Decks' } },
      { src: '/assets/gigs/epicentro-foro-2026-09-02.webp', alt: { en: 'JECC mixing, side view of the booth', es: 'JECC mezclando, vista lateral de la cabina' } },
      { src: '/assets/gigs/epicentro-foro-2026-09-03.webp', alt: { en: 'Close-up of a hand on the mixer in the booth', es: 'Primer plano de una mano sobre la mezcladora' } },
    ],
    recapUrl: 'https://www.youtube.com/shorts/wzY-Nf4brDg',
    setUrl: 'https://www.youtube.com/watch?v=zzbE4R2hu3o',
    genres: ['Tech House', 'Bass House'],
  },
  {
    id: 'local-8-2026-07-18',
    title: 'All Hands On Decks',
    date: '2026-07-18',
    venue: 'Local 8 Speakeasy',
    city: 'Chihuahua, MX',
    coverImage: '',
    flyerImage: '/assets/gigs/local-8-all-hands-on-decks-flyer.webp',
    flyerFocus: '50% 0%',
  },
  {
    id: 'local-8-2025-10-09',
    title: 'After Classes',
    date: '2025-10-09',
    venue: 'Local 8 Speakeasy',
    city: 'Chihuahua, MX',
    coverImage: '/assets/gigs/local-8-2025-10.webp',
    flyerImage: '/assets/gigs/local-8-2025-10-flyer.webp',
    flyerFocus: '50% 33%',
    gallery: [
      { src: '/assets/gigs/local-8-2025-10.webp', alt: { en: 'JECC mixing at the bar, surrounded by candles', es: 'JECC mezclando en la barra, entre velas' } },
      { src: '/assets/gigs/local-8-2025-10-02.webp', alt: { en: 'JECC in the booth above rows of candles', es: 'JECC en la cabina, sobre filas de velas' } },
    ],
    recapUrl: 'https://www.youtube.com/shorts/ivw6zWdqI8s',
  },
  {
    id: 'hard-rock-riviera-maya-2025-09-13',
    title: 'Heaven Pool Party',
    date: '2025-09-13',
    venue: 'Hard Rock Hotel Riviera Maya',
    city: 'Riviera Maya, MX',
    coverImage: '/assets/gigs/hard-rock-riviera-maya-2025-09.webp',
    flyerImage: '/assets/gigs/hard-rock-riviera-maya-2025-09-flyer.webp',
    flyerFocus: '50% 70%',
    gallery: [
      { src: '/assets/gigs/hard-rock-riviera-maya-2025-09.webp', alt: { en: 'JECC mixing next to the pool', es: 'JECC mezclando junto a la alberca' } },
      { src: '/assets/gigs/hard-rock-riviera-maya-2025-09-02.webp', alt: { en: 'JECC in the booth, facing the pool', es: 'JECC en la cabina, frente a la alberca' } },
    ],
    recapUrl: 'https://www.youtube.com/shorts/MBd23usq8M8',
    genres: ['House'],
  },
  // Only shows with a verifiable date belong here. For the others,
  // see ARCHIVE_SESSIONS below.
];

// Shown on the home page. Archive sessions never count.
export const CONFIRMED_GIG_COUNT = PAST_EVENTS.length;

// ---------------------------------------------------------------------------
// Archive — nights without a verified date, listed in a collapsed block under
// the past events. Once the date is confirmed, move the entry to PAST_EVENTS.
// ---------------------------------------------------------------------------
export type ArchiveSession = Pick<PastEvent, 'id' | 'title' | 'coverImage' | 'flyerImage'> & {
  venue?: string;
  city?: string;
  // Best known date, shown next to the "unverified" label.
  reportedDate?: IsoDate;
};

export const ARCHIVE_SESSIONS: ArchiveSession[] = [
  {
    id: 'bar-san-juan',
    title: 'Bar San Juan',
    reportedDate: '2023-08-06',
    coverImage: '/assets/gigs/bar-san-juan.webp',
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

// Newest first.
export const sortedPastEvents = () =>
  [...PAST_EVENTS].sort((a, b) => b.date.localeCompare(a.date));

// Soonest first. `today` drops dates that already happened; omit it at build
// time, when the visitor's "today" is unknown.
export const sortedUpcomingEvents = (today?: string) =>
  UPCOMING_EVENTS.filter((event) => !today || event.date >= today).sort((a, b) => a.date.localeCompare(b.date));

// Today in Chihuahua as 'YYYY-MM-DD' (the en-CA locale formats dates that way).
export const todayInChihuahua = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chihuahua' }).format(new Date());

// Pinned to UTC so a plain calendar date never shifts a day by time zone.
export const formatEventDate = (date: IsoDate, lang: 'en' | 'es') =>
  new Intl.DateTimeFormat(lang === 'es' ? 'es-MX' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${date}T00:00:00Z`)
  );
