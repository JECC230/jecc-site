import type { ComponentType } from 'react';
import { Home, Code2, Disc3, Car, Camera, Mail, Github, Instagram, Youtube, Facebook, Link2 } from 'lucide-react';
import { OFFICIAL_LINKS, SOCIAL_PROFILES } from './links';
import { TikTokIcon, SpotifyIcon, AppleMusicIcon, SoundCloudIcon } from '@/components/ui/icons';

// ---------------------------------------------------------------------------
// Site-wide identity
// ---------------------------------------------------------------------------
export const SITE = {
  name: 'JECC',
  fullName: 'Juan Esteban Campos Cruz',
  domain: 'info.jecc.mx',
  location: 'Chihuahua, MX',
  contactEmail: 'contacto@jecc.mx',
  epkUrl: OFFICIAL_LINKS.epk,
};

// ---------------------------------------------------------------------------
// Navigation — each item is its own route (see app/<id>/page.tsx)
// ---------------------------------------------------------------------------
export const NAV_ITEMS = [
  { id: 'hero', href: '/', icon: Home },
  { id: 'tech', href: '/tech', icon: Code2 },
  { id: 'dj', href: '/dj', icon: Disc3 },
  { id: 'car', href: '/car', icon: Car },
  { id: 'media', href: '/media', icon: Camera },
  { id: 'contact', href: '/contact', icon: Mail },
] as const;

// ---------------------------------------------------------------------------
// Social links — verified real profiles (see lib/links.ts), by facet
// ---------------------------------------------------------------------------
export type SocialLink = { platform: string; handle: string; href: string; icon: ComponentType<{ className?: string }> };

const instagram = (handle: string, href: string): SocialLink => ({ platform: 'Instagram', handle, href, icon: Instagram });
const youtube = (handle: string, href: string): SocialLink => ({ platform: 'YouTube', handle, href, icon: Youtube });
const tiktok = (handle: string, href: string): SocialLink => ({ platform: 'TikTok', handle, href, icon: TikTokIcon });

const DJ = {
  instagram: instagram('@jecc23', SOCIAL_PROFILES.instagram),
  tiktok: tiktok('@jecc__23', SOCIAL_PROFILES.tiktok),
  youtube: youtube('@jecc23', SOCIAL_PROFILES.youtube),
  spotify: { platform: 'Spotify', handle: 'JECC', href: SOCIAL_PROFILES.spotify, icon: SpotifyIcon },
  appleMusic: { platform: 'Apple Music', handle: 'JECC', href: SOCIAL_PROFILES.appleMusic, icon: AppleMusicIcon },
  soundcloud: { platform: 'SoundCloud', handle: 'JECC', href: SOCIAL_PROFILES.soundcloud, icon: SoundCloudIcon },
} satisfies Record<string, SocialLink>;

const GENERAL = {
  github: { platform: 'GitHub', handle: 'JECC230', href: SOCIAL_PROFILES.github, icon: Github },
  facebook: { platform: 'Facebook', handle: 'DJJECC', href: SOCIAL_PROFILES.facebook, icon: Facebook },
  linktree: { platform: 'Linktree', handle: 'JECC_23', href: OFFICIAL_LINKS.linktree, icon: Link2 },
} satisfies Record<string, SocialLink>;

const EMAIL: SocialLink = { platform: 'Email', handle: SITE.contactEmail, href: `mailto:${SITE.contactEmail}`, icon: Mail };

// Every account, for the Contact page. Titles live in i18n contact.socialGroups.
export const SOCIAL_GROUPS = {
  dj: Object.values(DJ),
  car: [
    instagram('@___jecc___', SOCIAL_PROFILES.instagramCars),
    tiktok('@jecc23', SOCIAL_PROFILES.tiktokCars),
    youtube('@JECC_23', SOCIAL_PROFILES.youtubeCars),
  ],
  sneakers: [
    instagram('@vite_cours', SOCIAL_PROFILES.instagramSneakers),
    youtube('@vitecours2454', SOCIAL_PROFILES.youtubeSneakers),
  ],
  general: Object.values(GENERAL),
} satisfies Record<string, SocialLink[]>;

// What the floating dock offers on each page, by NAV_ITEMS id. Six at most, so
// it fits on a phone, and never the same platform twice: the icons are all it
// shows. Pages without their own set use the hub's.
export const DOCK_LINKS: Record<(typeof NAV_ITEMS)[number]['id'], SocialLink[]> = {
  hero: [DJ.instagram, DJ.youtube, DJ.tiktok, DJ.spotify, GENERAL.github, GENERAL.linktree],
  tech: [GENERAL.github, EMAIL],
  dj: SOCIAL_GROUPS.dj,
  car: SOCIAL_GROUPS.car,
  media: SOCIAL_GROUPS.sneakers,
  contact: [EMAIL, GENERAL.github, GENERAL.facebook, GENERAL.linktree],
};

// ---------------------------------------------------------------------------
// B. Software Engineer & Tech Profile
// ---------------------------------------------------------------------------
export const TECH_STACK = [
  {
    category: { en: 'Languages', es: 'Lenguajes' },
    items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'Kotlin'],
  },
  {
    category: { en: 'Frontend & Frameworks', es: 'Frontend y frameworks' },
    items: ['React', 'Next.js', 'Jetpack Compose', 'Tailwind CSS'],
  },
  {
    category: { en: 'Backend & Data', es: 'Backend y datos' },
    items: ['Node.js', 'MySQL', 'AWS / Cloud', 'Git', 'CLI Workflows'],
  },
  {
    category: { en: 'Enterprise & Low-Code / RPA', es: 'Empresarial y low-code / RPA' },
    items: ['Google Apps Script', 'Mendix'],
  },
];

// ---------------------------------------------------------------------------
// Typed URLs / asset paths — catch malformed data at compile time.
// ---------------------------------------------------------------------------
// Local files are served from public/, so '/assets/x.jpg' ↔ public/assets/x.jpg.
// The leading slash is required (relative paths break on nested routes).
export type AssetPath = `/assets/${string}.${'jpg' | 'jpeg' | 'png' | 'webp' | 'avif' | 'gif' | 'svg'}`;
export type HttpsUrl = `https://${string}`;
export type ImageSrc = AssetPath | HttpsUrl;

export type Project = {
  id: string;
  title: string;
  tags: string[];
  // Screenshot. Projects with one get a double-width card.
  image: ImageSrc | '';
  // `key` looks up its display label in lib/i18n.ts (tech.linkLabels) so it's bilingual.
  links: { key: 'frontend' | 'backend' | 'view'; href: HttpsUrl }[];
  // Public, running product URL — shown as the card's primary action.
  live?: HttpsUrl;
  // Client work: the card says so instead of linking anywhere.
  isPrivate?: true;
  // Expensive AI / API capability shown as a "Pro" teaser (label in
  // lib/i18n.ts tech.pro.features[id]). The button only opens a modal — no
  // request is made and no endpoint exists behind it.
  pro?: string;
};

// Descriptions live in lib/i18n.ts (dictionaries.<lang>.tech.projects[id]) so they're bilingual.
// The order fills the 3-column grid: every row holds one double and one single card.
export const PROJECTS: Project[] = [
  {
    id: 'deckcue',
    title: 'DeckCue',
    tags: ['Next.js', 'Tauri', 'TypeScript', 'Web Audio API'],
    image: '/assets/projects/deckcue.webp',
    links: [],
    live: 'https://deckcue.jecc.mx/',
    pro: 'song-recognition',
  },
  {
    id: 'smarthome-app',
    title: 'SmartHome App',
    tags: ['Next.js', 'Node.js', 'MySQL', 'REST API'],
    image: '',
    links: [],
  },
  {
    id: 'fleet-automation-engine',
    title: 'Fleet Automation Engine',
    tags: ['Cloud', 'Automation', 'SQL', 'Alerting'],
    image: '',
    links: [],
    isPrivate: true,
  },
  {
    id: 'la-barber-777',
    title: 'La Barber 777',
    tags: ['Next.js', 'Tailwind CSS'],
    image: '/assets/projects/la-barber-777.webp',
    links: [],
    live: 'https://www.labarber777.com',
  },
  {
    id: 'codi',
    title: 'CoDi',
    tags: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Firestore'],
    image: '/assets/projects/codi.webp',
    links: [],
    live: 'https://codi.jecc.mx/',
  },
  {
    id: 'ml-car-classifier',
    title: 'ML Car Classifier',
    tags: ['Python', 'Machine Learning', 'Computer Vision'],
    image: '',
    links: [{ key: 'view', href: 'https://github.com/JECC230/ML_cars_v2' }],
    pro: 'live-classifier',
  },
];

// ---------------------------------------------------------------------------
// C. DJ & Producer — "JECC Sound"
// ---------------------------------------------------------------------------
export const MUSIC_GENRES = [
  'Tech House',
  'Bass House',
  'House',
  'Afro House',
  'UK Bass',
  'French House',
  'Nu-Disco',
];

export const DJ_GEAR = [
  'Pioneer CDJ-3000 (x2 / x4)',
  'Pioneer DJM-900NXS2',
  'Pioneer DJM-V10',
  'rekordbox / rekordbox DJ ecosystem',
];

// Real Shorts from the car channel (@jecc_23), titles as published (minus
// emoji and hashtags). All vertical, so AutoSection embeds them at 9:16.
// Short titles for the build cards. Each video belongs to one car only: the
// ones with both live in the channel gallery, under general.
const VIDEO = {
  battery: { id: 'qB1S6Q72GVo', title: { en: 'Bringing a dead battery back', es: 'Reviviendo una batería muerta' } },
  interior: { id: 'jZDonhRkDOo', title: { en: 'Carbon steering wheel and katana shifter', es: 'Volante de carbono y palanca de katana' } },
  injectors: { id: 'FLtZIrSPAr8', title: { en: 'Swapping the injectors', es: 'Cambiando los inyectores' } },
  hrExhaust: { id: 'LHThPHnSgj8', title: { en: 'Titanium Tomei cat-back on the VQ35HR', es: 'Catback Tomei de titanio en el VQ35HR' } },
  hrIntakes: { id: 'SoTjYcVhhOs', title: { en: 'Fitting 2.5-inch long-tube intakes', es: 'Poniendo intakes largos de 2.5 pulgadas' } },
  hrDetails: { id: 'dbfLd2N6Az0', title: { en: 'Beluga in detail: Cosmis wheels', es: 'Los detalles de Beluga: rines Cosmis' } },
};

export type TracklistEntry = { time: string; artist: string; track: string };

export type LiveSet = {
  id: string;
  title: string;
  date: string;
  youtubeId: string;
  tracklist: TracklistEntry[];
};

// Verified real uploads on the @jecc23 YouTube channel (titles and publish
// dates read straight off the video pages), matched to real genres from
// MUSIC_GENRES.
export const LIVE_SETS: LiveSet[] = [
  {
    id: 'qbcaDxMx5p0',
    title: 'CLUB IS CALLING — Tech House & Bass Set',
    date: '2026-07-31',
    youtubeId: 'qbcaDxMx5p0',
    tracklist: [],
  },
  {
    id: 'zbGB7Q_aMvY',
    title: 'JECC — House Session',
    date: '2025-03-04',
    youtubeId: 'zbGB7Q_aMvY',
    tracklist: [],
  },
];

// ---------------------------------------------------------------------------
// D. Automotive / Build Garage — "The VQ Lab"
// ---------------------------------------------------------------------------
export type ModCategory = { id: string; modIds: string[] };

export type CarBuild = {
  id: string;
  name: string;
  year: string;
  engine: string;
  trans: 'Manual' | 'Automatic'; // shown through i18n auto.transmissions
  badges: string[]; // ids into i18n auto.badges — e.g. 'launch-control'
  // Paint, shown as a swatch next to the car's name. `id` looks up the
  // bilingual name in i18n auto.colors.
  color: { id: string; hex: string };
  // 4:3 photo of this car, whole and centred, in public/assets/auto/. No plates.
  cover: AssetPath;
  // Build videos of this car alone, shown when its tab is selected. The row is
  // made for three.
  videos: { id: string; title: { en: string; es: string } }[];
  modCategories: ModCategory[];
};

// Two real builds. Display names for category/mod/badge ids live in
// lib/i18n.ts (dictionaries.<lang>.auto.modCategories / .mods / .badges).
export const CARS: CarBuild[] = [
  {
    id: 'vq35de-2003',
    name: 'Nissan 350Z',
    year: '2003',
    engine: 'VQ35DE',
    trans: 'Manual',
    badges: ['launch-control'],
    color: { id: 'silverstone', hex: '#8e9196' },
    cover: '/assets/auto/350z-2003.webp',
    videos: [VIDEO.injectors, VIDEO.interior, VIDEO.battery],
    modCategories: [
      { id: 'intake', modIds: ['plenum-spacer-z1', 'throttle-body-spacer', 'long-intake'] },
      { id: 'engine-management', modIds: ['aem-bypass', 'stage2-tune', 'launch-control'] },
      { id: 'cooling', modIds: ['mishimoto-thermostat'] },
      { id: 'fuel', modIds: ['injectors-400cc', 'hr-fuel-pump'] },
      { id: 'exhaust', modIds: ['ss-headers', 'test-pipe-no-cel'] },
      { id: 'suspension', modIds: ['amuse-coilovers'] },
      { id: 'interior', modIds: ['carbon-cluster', 'alcantara-wheel'] },
    ],
  },
  {
    id: 'vq35hr-2007',
    name: 'Nissan 350Z',
    year: '2007',
    engine: 'VQ35HR',
    trans: 'Automatic',
    badges: [],
    color: { id: 'pearl-white', hex: '#f5f4ef' },
    cover: '/assets/auto/350z-2007.webp',
    videos: [VIDEO.hrExhaust, VIDEO.hrIntakes, VIDEO.hrDetails],
    modCategories: [
      { id: 'intake', modIds: ['stillen-intake'] },
      { id: 'exhaust', modIds: ['tomei-catback', 'ss-test-pipe'] },
      { id: 'engine-management', modIds: ['rev-tune'] },
      { id: 'lighting', modIds: ['govee-underglow'] },
      { id: 'wheels', modIds: ['cosmis-wheels'] },
      { id: 'interior', modIds: ['alcantara-leather-wheel'] },
    ],
  },
];

// Photos by JECC, plus four frames from the @jecc_23 Shorts (steering, engines,
// wheel). Plates are painted out: keep it that way when adding more. Captions
// live in i18n auto.gallery. `size` is the tile in the grid; the large, the wide
// and the ten single ones fill it exactly, with no gaps.
export type GalleryPhoto = { id: string; src: AssetPath; size?: 'large' | 'wide'; focus?: string };

export const AUTO_GALLERY: GalleryPhoto[] = [
  { id: 'duo-front', src: '/assets/auto/350z-duo-front.webp', size: 'large' },
  { id: '2003', src: '/assets/auto/350z-2003.webp' },
  { id: '2007', src: '/assets/auto/350z-2007.webp', focus: '55% 50%' },
  { id: '2003-steering', src: '/assets/auto/350z-2003-steering.webp' },
  { id: '2003-wheel', src: '/assets/auto/350z-2003-wheel.webp', focus: '50% 80%' },
  { id: 'duo-side', src: '/assets/auto/350z-duo-side.webp', size: 'wide', focus: '50% 42%' },
  { id: '2003-engine', src: '/assets/auto/350z-2003-engine.webp' },
  { id: '2007-engine', src: '/assets/auto/350z-2007-engine.webp', focus: '50% 25%' },
  { id: '2007-front', src: '/assets/auto/350z-2007-front.webp', focus: '35% 50%' },
  { id: 'duo-wings', src: '/assets/auto/350z-duo-wings.webp', focus: '50% 65%' },
  { id: 'duo-headlight', src: '/assets/auto/350z-duo-headlight.webp', focus: '50% 40%' },
  { id: 'duo-rear', src: '/assets/auto/350z-duo-rear.webp', focus: '0% 50%' },
];

// Both cars in one frame, for the hub.
export const CARS_COVER: AssetPath = '/assets/auto/350z-duo-front.webp';

// ---------------------------------------------------------------------------
// E. Creative Media & Lifestyle
// ---------------------------------------------------------------------------
// Captions live in i18n media.portraits. One large and four single tiles fill
// the grid exactly.
export const PORTRAITS: GalleryPhoto[] = [
  { id: 'astro-boy', src: '/assets/press/jecc-epicentro-foro.jpg', size: 'large', focus: '50% 20%' },
  { id: 'studio', src: '/assets/press/jecc-portrait.jpg' },
  { id: 'rooftop', src: '/assets/press/broll-panorama-sunset.webp' },
  { id: 'poolside', src: '/assets/gigs/hard-rock-riviera-maya-2025-09-02.webp', focus: '100% 50%' },
  { id: 'jersey', src: '/assets/gigs/epicentro-foro-2026-09-02.webp', focus: '50% 70%' },
];

// Vite Cours, the sneaker project: videos from its YouTube channel, under their
// original titles.
export const SNEAKER_VIDEOS = [
  { id: 'doZPDiEYH5k', title: 'El primer Jordan 1 del año (2021)' },
  { id: 'eCbCGIVkBLU', title: 'Lo más importante en los sneakers' },
  { id: 'i_rp2CmTbPk', title: 'Jordan 1 Mid Black Toe' },
];

export const SETUP_GEAR = [
  { en: 'MacBook Pro (Apple Silicon)', es: 'MacBook Pro (Apple Silicon)' },
  { en: 'Pioneer DM-50D studio monitors', es: 'Monitores de estudio Pioneer DM-50D' },
  { en: 'OLED reference display', es: 'Pantalla OLED de referencia' },
  { en: 'Audio interface + XLR chain', es: 'Interfaz de audio + cadena XLR' },
  { en: 'Mirrorless camera + prime lenses', es: 'Cámara mirrorless + lentes fijos' },
];
