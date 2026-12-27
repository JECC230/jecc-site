// Electronic press kit data. The bio and every label live in lib/i18n.ts (epk).

import type { AssetPath } from './data';

export const EPK = {
  base: 'Chihuahua, MX',
  bpm: '118–171',
};

// Technical rider, as published on MavelPoint ("Main Setup").
// TODO(JECC): exact player/mixer models, booth monitoring, hospitality, travel.
// Until then the modal says the full rider is sent on request.
export const RIDER = {
  players: '3 × Pioneer DJ CDJ',
  mixer: 'Pioneer DJ',
};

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
