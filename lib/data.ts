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
// Social links — verified real profiles (see lib/links.ts)
// ---------------------------------------------------------------------------
// Curated set for the floating dock (kept short so it doesn't overflow on mobile).
export const DOCK_LINKS = [
  { label: 'Instagram', href: SOCIAL_PROFILES.instagram, icon: Instagram },
  { label: 'YouTube', href: SOCIAL_PROFILES.youtube, icon: Youtube },
  { label: 'TikTok', href: SOCIAL_PROFILES.tiktok, icon: TikTokIcon },
  { label: 'Spotify', href: SOCIAL_PROFILES.spotify, icon: SpotifyIcon },
  { label: 'SoundCloud', href: SOCIAL_PROFILES.soundcloud, icon: SoundCloudIcon },
  { label: 'GitHub', href: SOCIAL_PROFILES.github, icon: Github },
];

// Full set for the Contact page.
export const SOCIAL_LINKS = [
  ...DOCK_LINKS,
  { label: 'Apple Music', href: SOCIAL_PROFILES.appleMusic, icon: AppleMusicIcon },
  { label: 'Facebook', href: SOCIAL_PROFILES.facebook, icon: Facebook },
  { label: 'Linktree', href: OFFICIAL_LINKS.linktree, icon: Link2 },
];

// ---------------------------------------------------------------------------
// B. Software Engineer & Tech Profile
// ---------------------------------------------------------------------------
export const TECH_STACK = [
  {
    category: 'Languages',
    items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'Kotlin'],
  },
  {
    category: 'Frontend & Frameworks',
    items: ['React', 'Next.js', 'Jetpack Compose', 'Tailwind CSS'],
  },
  {
    category: 'Backend & Data',
    items: ['Node.js', 'MySQL', 'AWS / Cloud', 'Git', 'CLI Workflows'],
  },
  {
    category: 'Enterprise & Low-Code / RPA',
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
  trans: string;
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
export const AUTO_GALLERY: { id: string; src: AssetPath; size?: 'large' | 'wide'; focus?: string }[] = [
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
export type GalleryImage = { src: ImageSrc; alt: string; category: 'concerts' };

// Real thumbnails pulled from the @jecc23 YouTube channel — no fabricated
// placeholders. 'urban' and 'automotive' shots aren't available from any
// account this site can pull from automatically (Instagram/TikTok don't
// expose their feeds to a plain fetch); add real files to
// public/assets/gallery/ and reintroduce those categories when you have them.
export const MEDIA_GALLERY: GalleryImage[] = [
  { src: 'https://i.ytimg.com/vi/qbcaDxMx5p0/hqdefault.jpg', alt: 'CLUB IS CALLING — Tech House & Bass Set', category: 'concerts' },
  { src: 'https://i.ytimg.com/vi/zbGB7Q_aMvY/hqdefault.jpg', alt: 'JECC — House Session', category: 'concerts' },
  { src: 'https://i.ytimg.com/vi/YwXKxheInNY/hqdefault.jpg', alt: 'DJ set — JECC', category: 'concerts' },
  { src: 'https://i.ytimg.com/vi/gNpcGNq-Spk/hqdefault.jpg', alt: 'TMIC Set — JECC', category: 'concerts' },
  { src: 'https://i.ytimg.com/vi/DZCVHeHqJYc/hqdefault.jpg', alt: 'Experimental Set — JECC', category: 'concerts' },
];

export const SETUP_GEAR = [
  'MacBook Pro (Apple Silicon)',
  'Pioneer DM-50D studio monitors',
  'OLED reference display',
  'Audio interface + XLR chain',
  'Mirrorless camera + prime lenses',
];
