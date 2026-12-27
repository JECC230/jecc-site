// Electronic press kit data. The bio and every label live in lib/i18n.ts (epk).

import type { AssetPath, HttpsUrl, ImageSrc } from './data';

export const EPK = {
  base: 'Chihuahua, MX',
  bpm: '118–171',
};

export type RiderSetupId = 'cdj' | 'xdj-az' | 'xdj-xz' | 'xdj-rx3' | 'xdj-rx2';

// Booth setups the promoter can pick from. The choice is written into the
// booking email. One-line descriptions live in i18n epk.rider.details.
// TODO(JECC): exact CDJ/mixer models, booth monitoring, hospitality, travel.
export const RIDER_SETUPS: { id: RiderSetupId; name: string; preferred?: true }[] = [
  { id: 'cdj', name: '3 × Pioneer DJ CDJ + mixer', preferred: true },
  { id: 'xdj-az', name: 'AlphaTheta XDJ-AZ' },
  { id: 'xdj-xz', name: 'Pioneer DJ XDJ-XZ' },
  { id: 'xdj-rx3', name: 'Pioneer DJ XDJ-RX3' },
  { id: 'xdj-rx2', name: 'Pioneer DJ XDJ-RX2' },
];

export const DEFAULT_RIDER_SETUP: RiderSetupId = 'cdj';

// Subsections of the downloads block, in display order. Titles live in i18n
// epk.assetCategories.
export const PRESS_CATEGORIES = ['studio', 'live', 'logos', 'broll'] as const;
export type PressCategory = (typeof PRESS_CATEGORIES)[number];

type PressAssetBase = {
  category: PressCategory;
  // Shown under the label so press knows what they're getting.
  spec: string;
};

// A file in public/, downloaded directly.
type LocalPressAsset = PressAssetBase & {
  // Looks up its bilingual label in i18n epk.assets.
  id: 'portrait' | 'epicentro' | 'hardRock' | 'logoBlack' | 'logoWhite';
  file: AssetPath | `/${string}.png`;
  // Tile behind the preview; the logos are transparent PNGs.
  tile?: 'light' | 'dark';
  externalUrl?: undefined;
};

// Something too heavy for the repo (video), opened in a new tab.
type ExternalPressAsset = PressAssetBase & {
  id: string;
  label: { en: string; es: string };
  // Empty until the file is uploaded.
  externalUrl: HttpsUrl | '';
  // Still frame. Without one the card shows a film icon.
  preview?: ImageSrc;
};

export type PressAsset = LocalPressAsset | ExternalPressAsset;

// Location metadata is stripped from the photos: keep it that way when
// replacing them.
//
// Clean clips (no text on screen) are hosted on Google Drive, shared with
// "Anyone with the link" as Viewer. To replace a file and keep its link, use
// "Manage versions" on Drive. A clip with an empty externalUrl stays hidden, and
// if all of them are empty the page offers to request them by email.
export const PRESS_ASSETS: PressAsset[] = [
  { id: 'portrait', category: 'studio', file: '/assets/press/jecc-portrait.jpg', spec: 'JPG · 512 × 512' },
  { id: 'epicentro', category: 'live', file: '/assets/press/jecc-epicentro-foro.jpg', spec: 'JPG · 1290 × 1612' },
  { id: 'hardRock', category: 'live', file: '/assets/press/jecc-hard-rock-riviera-maya.jpg', spec: 'JPG · 3000 × 3000' },
  { id: 'logoBlack', category: 'logos', file: '/logo-black.png', spec: 'PNG · 806 × 1248', tile: 'light' },
  { id: 'logoWhite', category: 'logos', file: '/logo-white.png', spec: 'PNG · 806 × 1248', tile: 'dark' },

  // epic centro n.MOV
  {
    id: 'broll-epicentro-front',
    category: 'broll',
    label: { en: 'Epicentro Foro, booth front', es: 'Epicentro Foro, cabina de frente' },
    spec: 'MOV · 1:31 · 1080 × 1920',
    preview: '/assets/press/broll-epicentro-front.webp',
    externalUrl: 'https://drive.google.com/file/d/1j7BC1DPMQ3kgT18AfKAw7MwBAvoEE-W8/view',
  },
  // epic centro.mov
  {
    id: 'broll-epicentro-side',
    category: 'broll',
    label: { en: 'Epicentro Foro, side view', es: 'Epicentro Foro, vista lateral' },
    spec: 'MOV · 0:28 · 2160 × 3840',
    preview: '/assets/press/broll-epicentro-side.webp',
    externalUrl: 'https://drive.google.com/file/d/1Ng6gkvMz5VutKuc-lE8LwX3gc7HBRGyY/view',
  },
  // hard rock n.MOV
  {
    id: 'broll-hard-rock-booth',
    category: 'broll',
    label: { en: 'Hard Rock Riviera Maya, booth and pool', es: 'Hard Rock Riviera Maya, cabina y alberca' },
    spec: 'MOV · 0:24 · 2160 × 3840',
    preview: '/assets/press/broll-hard-rock-booth.webp',
    externalUrl: 'https://drive.google.com/file/d/1oUz-KKQ34htEq5ml9oTPaMNhBaASn8CK/view',
  },
  // hard rock.MOV
  {
    id: 'broll-hard-rock-pool',
    category: 'broll',
    label: { en: 'Hard Rock Riviera Maya, from the pool', es: 'Hard Rock Riviera Maya, desde la alberca' },
    spec: 'MOV · 0:20 · 1080 × 1920',
    preview: '/assets/press/broll-hard-rock-pool.webp',
    externalUrl: 'https://drive.google.com/file/d/1pEJGIfpjOlK6tuic3Q4JjXsUlattRPVW/view',
  },
  // local 8 primera vez.MP4
  {
    id: 'broll-local-8',
    category: 'broll',
    label: { en: 'Local 8, in the booth', es: 'Local 8, en cabina' },
    spec: 'MP4 · 1:37 · 720 × 1280',
    preview: '/assets/press/broll-local-8.webp',
    externalUrl: 'https://drive.google.com/file/d/1dFygFspl2oXOpILneN-hWjC8UYzckHSX/view',
  },
  // panorama azotea.MP4
  {
    id: 'broll-panorama-night',
    category: 'broll',
    label: { en: 'Panorama Azotea, night', es: 'Panorama Azotea, noche' },
    spec: 'MP4 · 2:39 · 720 × 1280',
    preview: '/assets/press/broll-panorama-night.webp',
    externalUrl: 'https://drive.google.com/file/d/1Wb-G-SxSor1l8oBHv2ljWlhYMPwMxy52/view',
  },
  // panorama la azotea.mov
  {
    id: 'broll-panorama-sunset',
    category: 'broll',
    label: { en: 'Panorama Azotea, late afternoon', es: 'Panorama Azotea, tarde' },
    spec: 'MOV · 0:09 · 720 × 1280',
    preview: '/assets/press/broll-panorama-sunset.webp',
    externalUrl: 'https://drive.google.com/file/d/1KlTILpvKxlMcZqp1WiVvLdvTLhuRzsAl/view',
  },
];

// What the page shows: everything except clips still waiting for their link.
export const PUBLISHED_PRESS_ASSETS = PRESS_ASSETS.filter((asset) => asset.externalUrl !== '');
