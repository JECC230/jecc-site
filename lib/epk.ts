// Electronic press kit data. The bio and every label live in lib/i18n.ts (epk).

import type { AssetPath } from './data';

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

export type PressAsset = {
  // Looks up its bilingual label in i18n epk.assets.
  id: 'portrait' | 'epicentro' | 'hardRock' | 'logoBlack' | 'logoWhite';
  file: AssetPath | `/${string}.png`;
  // Shown next to the label so press knows what they're getting.
  spec: string;
  // Tile behind the preview; the logos are transparent PNGs.
  tile?: 'light' | 'dark';
};

// Files live in public/. Location metadata is stripped from the photos: keep it
// that way when replacing them.
export const PRESS_ASSETS: PressAsset[] = [
  { id: 'portrait', file: '/assets/press/jecc-portrait.jpg', spec: 'JPG · 512 × 512' },
  { id: 'epicentro', file: '/assets/press/jecc-epicentro-foro.jpg', spec: 'JPG · 1290 × 1612' },
  { id: 'hardRock', file: '/assets/press/jecc-hard-rock-riviera-maya.jpg', spec: 'JPG · 3000 × 3000' },
  { id: 'logoBlack', file: '/logo-black.png', spec: 'PNG · 806 × 1248', tile: 'light' },
  { id: 'logoWhite', file: '/logo-white.png', spec: 'PNG · 806 × 1248', tile: 'dark' },
];
