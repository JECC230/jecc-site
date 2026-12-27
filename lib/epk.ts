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
  externalUrl: HttpsUrl;
  // Still frame. Without one the card shows a film icon.
  preview?: ImageSrc;
};

export type PressAsset = LocalPressAsset | ExternalPressAsset;

// Location metadata is stripped from the photos: keep it that way when
// replacing them.
//
// To add clean clips (no text on screen), host them on Drive or similar, set the
// link to "anyone with the link" and add an entry like this one. Until there is
// one, the page offers to request them by email.
//
//   {
//     id: 'broll-2027',
//     category: 'broll',
//     label: { en: 'Booth clips', es: 'Clips en cabina' },
//     spec: 'MP4 · 4K',
//     externalUrl: 'https://drive.google.com/drive/folders/...',
//     preview: '/assets/press/broll-2027.webp', // optional
//   },
export const PRESS_ASSETS: PressAsset[] = [
  { id: 'portrait', category: 'studio', file: '/assets/press/jecc-portrait.jpg', spec: 'JPG · 512 × 512' },
  { id: 'epicentro', category: 'live', file: '/assets/press/jecc-epicentro-foro.jpg', spec: 'JPG · 1290 × 1612' },
  { id: 'hardRock', category: 'live', file: '/assets/press/jecc-hard-rock-riviera-maya.jpg', spec: 'JPG · 3000 × 3000' },
  { id: 'logoBlack', category: 'logos', file: '/logo-black.png', spec: 'PNG · 806 × 1248', tile: 'light' },
  { id: 'logoWhite', category: 'logos', file: '/logo-white.png', spec: 'PNG · 806 × 1248', tile: 'dark' },
];
