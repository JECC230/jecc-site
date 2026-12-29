// Schema.org graphs, built from the same data the pages render so they can't
// drift apart. Nodes point at each other by @id across pages. The person, the
// artist and each event keep one @id in both languages: they are one entity. Only
// the page nodes differ.

import { MUSIC_GENRES, PROJECTS, SITE } from './data';
import { sortedPastEvents, sortedUpcomingEvents, type PastEvent, type UpcomingEvent } from './events';
import { dictionaries, type Lang } from './i18n';
import { ARTIST_MEDIA, OFFICIAL_LINKS, SOCIAL_PROFILES } from './links';
import { HTML_LANG, localePath } from './locale';
import { absoluteUrl, PAGES, type PageId } from './seo';

const WEBSITE_ID = absoluteUrl('/#website');
const PERSON_ID = absoluteUrl('/#person');
const ARTIST_ID = absoluteUrl('/dj/#artist');

const { instagramSneakers, youtubeSneakers, ...PERSONAL_PROFILES } = SOCIAL_PROFILES;
const { instagram, youtube, tiktok, spotify, appleMusic, soundcloud, facebook } = SOCIAL_PROFILES;

const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

const HOME = {
  '@type': 'Place',
  address: { '@type': 'PostalAddress', addressLocality: 'Chihuahua', addressRegion: 'Chihuahua', addressCountry: 'MX' },
};

// Enough to name the person on pages where they aren't the main subject.
const PERSON_REF = { '@type': 'Person', '@id': PERSON_ID, name: SITE.fullName, url: absoluteUrl('/') };

const webPage = (type: string, id: PageId, lang: Lang) => {
  const url = absoluteUrl(localePath(PAGES[id].path, lang));
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: PAGES[id][lang].title,
    description: PAGES[id][lang].description,
    inLanguage: HTML_LANG[lang],
    isPartOf: { '@id': WEBSITE_ID },
  };
};

export const hubJsonLd = (lang: Lang) =>
  graph(
    { '@type': 'WebSite', '@id': WEBSITE_ID, url: absoluteUrl('/'), name: SITE.name, alternateName: SITE.fullName, inLanguage: Object.values(HTML_LANG) },
    { ...webPage('ProfilePage', 'hub', lang), mainEntity: { '@id': PERSON_ID } },
    {
      ...PERSON_REF,
      alternateName: SITE.name,
      image: absoluteUrl(ARTIST_MEDIA.avatar),
      description: PAGES.hub[lang].description,
      jobTitle: dictionaries[lang].hero.roles,
      homeLocation: HOME,
      knowsAbout: ['Software Engineering', 'Data Analysis', ...MUSIC_GENRES, 'Nissan 350Z', 'VQ35DE', 'VQ35HR'],
      // Vite Cours has its own accounts: they identify the project, not the person.
      brand: { '@type': 'Brand', name: 'Vite Cours', sameAs: [instagramSneakers, youtubeSneakers] },
      sameAs: [...Object.values(PERSONAL_PROFILES), OFFICIAL_LINKS.linktree],
    }
  );

// Event cities are written 'Chihuahua, MX'.
const place = (venue: string, city: string) => {
  const [addressLocality, addressCountry] = city.split(', ');
  return { '@type': 'Place', name: venue, address: { '@type': 'PostalAddress', addressLocality, addressCountry } };
};

const eventBase = (event: PastEvent | UpcomingEvent, image?: string) => ({
  '@type': 'MusicEvent',
  '@id': absoluteUrl(`/dj/#${event.id}`),
  name: event.title,
  startDate: event.date,
  location: place(event.venue, event.city),
  ...(image && { image: absoluteUrl(image) }),
});

const upcomingEvent = (event: UpcomingEvent) => ({
  ...eventBase(event, event.coverImage),
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  isAccessibleForFree: event.access === 'free',
  performer: [
    { '@id': ARTIST_ID },
    ...event.lineup.filter((name) => name !== SITE.name).map((name) => ({ '@type': 'PerformingGroup', name })),
  ],
  ...(event.ticketUrl && { offers: { '@type': 'Offer', url: event.ticketUrl } }),
});

const pastEvent = (event: PastEvent) => ({
  ...eventBase(event, event.flyerImage || event.coverImage),
  performer: { '@id': ARTIST_ID },
  ...(event.setUrl && { recordedIn: { '@type': 'CreativeWork', name: `${event.title} (DJ set)`, url: event.setUrl } }),
});

export const djJsonLd = (lang: Lang) =>
  graph(
    { ...webPage('WebPage', 'dj', lang), mainEntity: { '@id': ARTIST_ID } },
    {
      '@type': 'MusicGroup',
      '@id': ARTIST_ID,
      name: SITE.name,
      url: absoluteUrl('/dj/'),
      image: absoluteUrl(ARTIST_MEDIA.avatar),
      logo: absoluteUrl('/logo-black.png'),
      description: dictionaries[lang].epk.bio.short[0],
      genre: MUSIC_GENRES,
      location: HOME,
      member: PERSON_REF,
      sameAs: [instagram, youtube, tiktok, spotify, appleMusic, soundcloud, facebook, OFFICIAL_LINKS.linktree],
    },
    ...sortedUpcomingEvents().map(upcomingEvent),
    ...sortedPastEvents().map(pastEvent)
  );

export const techJsonLd = (lang: Lang) =>
  graph({
    ...webPage('CollectionPage', 'tech', lang),
    about: PERSON_REF,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((project, i) => {
        const url = project.live ?? project.links[0]?.href;
        return {
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'CreativeWork',
            name: project.title,
            description: dictionaries[lang].tech.projects[project.id],
            keywords: project.tags.join(', '),
            creator: { '@id': PERSON_ID },
            ...(url && { url }),
            ...(project.image && { image: absoluteUrl(project.image) }),
          },
        };
      }),
    },
  });
