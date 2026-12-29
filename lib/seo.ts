import type { Metadata } from 'next';
import type { Lang } from './i18n';
import { HTML_LANG, localePath } from './locale';

export const SITE_URL = 'https://info.jecc.mx';
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

type Copy = { title: string; description: string; imageAlt: string };
type Page = { path: `/${string}`; card: string } & Record<Lang, Copy>;

// Search and link-preview copy, one entry per route. `card` names the image in
// public/assets/og/, built by scripts/build-og.mjs, which holds the text drawn on
// it; the Spanish one ends in -es.
export const PAGES = {
  hub: {
    path: '/',
    card: 'hub',
    en: {
      title: 'JECC — Software Engineer, DJ & 350Z Builder in Chihuahua, MX',
      description:
        'Juan Esteban Campos Cruz (JECC): software engineer, Tech House and House DJ and producer, and builder of two VQ35 Nissan 350Zs in Chihuahua, Mexico.',
      imageAlt: 'JECC behind the decks, and two Nissan 350Zs, one white and one gray',
    },
    es: {
      title: 'JECC — Ingeniero de software, DJ y 350Z en Chihuahua, MX',
      description:
        'Juan Esteban Campos Cruz (JECC): ingeniero de software, DJ y productor de Tech House y House, y constructor de dos Nissan 350Z con motor VQ35 en Chihuahua, México.',
      imageAlt: 'JECC en la cabina, y dos Nissan 350Z, uno blanco y uno gris',
    },
  },
  tech: {
    path: '/tech/',
    card: 'tech',
    en: {
      title: 'JECC — Software Engineer in Chihuahua, MX | Projects & Stack',
      description:
        'Web apps, Android apps, data pipelines and automation by Juan Esteban Campos Cruz: DeckCue, CoDi, La Barber 777 and more, with the stack behind them.',
      imageAlt: 'Screenshots of DeckCue and CoDi, two projects by JECC',
    },
    es: {
      title: 'JECC — Ingeniero de software en Chihuahua | Proyectos',
      description:
        'Apps web y Android, pipelines de datos y automatización de Juan Esteban Campos Cruz: DeckCue, CoDi, La Barber 777 y más, con el stack detrás de cada uno.',
      imageAlt: 'Capturas de DeckCue y CoDi, dos proyectos de JECC',
    },
  },
  dj: {
    path: '/dj/',
    card: 'dj',
    en: {
      title: 'JECC — DJ & Producer | Press Kit, Events & Booking',
      description:
        'Official press kit of JECC, Tech House and House DJ and producer from Chihuahua, MX: events, biography, discography, press photos, technical rider and booking.',
      imageAlt: 'JECC behind the decks at Epicentro Foro',
    },
    es: {
      title: 'JECC — DJ y productor en Chihuahua | Kit de prensa y booking',
      description:
        'Kit de prensa oficial de JECC, DJ y productor de Tech House y House en Chihuahua, MX: eventos, biografía, discografía, fotos, rider técnico y booking.',
      imageAlt: 'JECC en la cabina de Epicentro Foro',
    },
  },
  car: {
    path: '/car/',
    card: 'car',
    en: {
      title: 'JECC — Nissan 350Z Builds | VQ35DE & VQ35HR',
      description:
        'Two Nissan 350Z builds in Chihuahua, MX: a 2003 manual with the VQ35DE and a 2007 automatic with the VQ35HR. Full mod lists, photos and videos.',
      imageAlt: 'A white 2007 and a gray 2003 Nissan 350Z, parked side by side',
    },
    es: {
      title: 'JECC — Builds de Nissan 350Z | VQ35DE y VQ35HR',
      description:
        'Dos Nissan 350Z en Chihuahua, MX: un 2003 manual con VQ35DE y un 2007 automático con VQ35HR. Lista completa de modificaciones, fotos y videos.',
      imageAlt: 'Un Nissan 350Z 2007 blanco y un 2003 gris, estacionados lado a lado',
    },
  },
  media: {
    path: '/media/',
    card: 'media',
    en: {
      title: 'JECC — Portraits, Sneakers & Studio Setup',
      description:
        'The visual side of JECC: portraits from the booth, the Vite Cours sneaker project, and the gear used for music, photo and video.',
      imageAlt: 'JECC mixing in the booth at Panorama Azotea',
    },
    es: {
      title: 'JECC — Retratos, sneakers y setup de estudio',
      description:
        'El lado visual de JECC: retratos desde la cabina, el proyecto de sneakers Vite Cours y el equipo que usa para música, foto y video.',
      imageAlt: 'JECC mezclando en la cabina de Panorama Azotea',
    },
  },
  contact: {
    path: '/contact/',
    card: 'contact',
    en: {
      title: 'Contact JECC — DJ Booking & Software Projects',
      description:
        'Book JECC for a DJ set or get in touch about a software project or collaboration. Based in Chihuahua, MX. Email and every official profile.',
      imageAlt: 'Portrait of JECC',
    },
    es: {
      title: 'Contacto — Booking de DJ y proyectos de software | JECC',
      description:
        'Contrata a JECC para un DJ set o escríbele sobre un proyecto de software o una colaboración. En Chihuahua, MX. Correo y todos sus perfiles oficiales.',
      imageAlt: 'Retrato de JECC',
    },
  },
  privacy: {
    path: '/privacy/',
    card: 'hub',
    en: {
      title: 'JECC — Privacy Policy',
      description:
        'What data info.jecc.mx handles, the third-party services it uses, and how to get in touch about it.',
      imageAlt: 'JECC behind the decks, and two Nissan 350Zs, one white and one gray',
    },
    es: {
      title: 'JECC — Política de privacidad',
      description:
        'Qué datos maneja info.jecc.mx, qué servicios de terceros usa y cómo escribir para preguntar por ellos.',
      imageAlt: 'JECC en la cabina, y dos Nissan 350Z, uno blanco y uno gris',
    },
  },
} satisfies Record<string, Page>;

export type PageId = keyof typeof PAGES;

const OG_LOCALE = { en: 'en_US', es: 'es_MX' } as const;

// Every version of a page, itself included, for hreflang. The plain `es` covers
// Spanish speakers outside Mexico; anyone else gets English.
export const languageAlternates = (path: string) => ({
  [HTML_LANG.en]: absoluteUrl(path),
  [HTML_LANG.es]: absoluteUrl(localePath(path, 'es')),
  es: absoluteUrl(localePath(path, 'es')),
  'x-default': absoluteUrl(path),
});

export function pageMetadata(id: PageId, lang: Lang): Metadata {
  const { path, card, [lang]: copy }: Page = PAGES[id];
  const { title, description, imageAlt } = copy;
  const url = absoluteUrl(localePath(path, lang));
  const image = `/assets/og/${card}${lang === 'es' ? '-es' : ''}.jpg`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: 'website',
      siteName: 'JECC',
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE[lang === 'en' ? 'es' : 'en'],
      title,
      description,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt, type: 'image/jpeg' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: image, alt: imageAlt }] },
  };
}
