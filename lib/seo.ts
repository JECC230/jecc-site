import type { Metadata } from 'next';

export const SITE_URL = 'https://info.jecc.mx';
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

type Page = { path: `/${string}`; title: string; description: string; image: string; imageAlt: string };

// Search and link-preview copy, one entry per route. The HTML is exported once,
// in English; Spanish is applied in the browser. Cards are built by
// scripts/build-og.mjs, which holds the text drawn on them.
export const PAGES = {
  hub: {
    path: '/',
    title: 'JECC — Software Engineer, DJ & 350Z Builder in Chihuahua, MX',
    description:
      'Juan Esteban Campos Cruz (JECC): software engineer, Tech House and House DJ and producer, and builder of two VQ35 Nissan 350Zs in Chihuahua, Mexico.',
    image: '/assets/og/hub.jpg',
    imageAlt: 'JECC behind the decks, and two Nissan 350Zs, one white and one gray',
  },
  tech: {
    path: '/tech/',
    title: 'JECC — Software Engineer in Chihuahua, MX | Projects & Stack',
    description:
      'Web apps, Android apps, data pipelines and automation by Juan Esteban Campos Cruz: DeckCue, CoDi, La Barber 777 and more, with the stack behind them.',
    image: '/assets/og/tech.jpg',
    imageAlt: 'Screenshots of DeckCue and CoDi, two projects by JECC',
  },
  dj: {
    path: '/dj/',
    title: 'JECC — DJ & Producer | Press Kit, Events & Booking',
    description:
      'Official press kit of JECC, Tech House and House DJ and producer from Chihuahua, MX: events, biography, discography, press photos, technical rider and booking.',
    image: '/assets/og/dj.jpg',
    imageAlt: 'JECC behind the decks at Epicentro Foro',
  },
  car: {
    path: '/car/',
    title: 'JECC — Nissan 350Z Builds | VQ35DE & VQ35HR',
    description:
      'Two Nissan 350Z builds in Chihuahua, MX: a 2003 manual with the VQ35DE and a 2007 automatic with the VQ35HR. Full mod lists, photos and videos.',
    image: '/assets/og/car.jpg',
    imageAlt: 'A white 2007 and a gray 2003 Nissan 350Z, parked side by side',
  },
  media: {
    path: '/media/',
    title: 'JECC — Portraits, Sneakers & Studio Setup',
    description:
      'The visual side of JECC: portraits from the booth, the Vite Cours sneaker project, and the gear used for music, photo and video.',
    image: '/assets/og/media.jpg',
    imageAlt: 'JECC mixing in the booth at Panorama Azotea',
  },
  contact: {
    path: '/contact/',
    title: 'Contact JECC — DJ Booking & Software Projects',
    description:
      'Book JECC for a DJ set or get in touch about a software project or collaboration. Based in Chihuahua, MX. Email and every official profile.',
    image: '/assets/og/contact.jpg',
    imageAlt: 'Portrait of JECC',
  },
  privacy: {
    path: '/privacy/',
    title: 'JECC — Privacy Policy',
    description: 'What data info.jecc.mx handles, the third-party services it uses, and how to get in touch about it.',
    image: '/assets/og/hub.jpg',
    imageAlt: 'JECC behind the decks, and two Nissan 350Zs, one white and one gray',
  },
} satisfies Record<string, Page>;

// Next replaces a parent's `openGraph` and `twitter` instead of merging them, so
// every page needs the complete set.
export function pageMetadata(id: keyof typeof PAGES): Metadata {
  const { path, title, description, image, imageAlt }: Page = PAGES[id];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...OG_BASE, title, description, url: path, images: [{ url: image, width: 1200, height: 630, alt: imageAlt, type: 'image/jpeg' }] },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: image, alt: imageAlt }] },
  };
}

const OG_BASE = { type: 'website', siteName: 'JECC', locale: 'en_US', alternateLocale: 'es_MX' } as const;
