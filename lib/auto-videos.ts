// Every upload on the car channel (@JECC_23), newest first, sorted by the car it
// is about. Kept out of lib/videos.ts and read only by the /car/ server page,
// which passes it down as a prop: the list is long, and this way no other page
// downloads it.

import latest from './latest-content.json';
import type { Video, VideoCar } from './videos';

// Corrections by YouTube id, for videos whose title doesn't say which car it is
// or says it misleadingly. These win over every rule below.
export const MANUAL_AUTO_OVERRIDES: Record<string, VideoCar> = {
  qB1S6Q72GVo: 'vq35de-2003', // Reviving a dead battery
  '6mKl-AxyjI4': 'vq35hr-2007', // El verdadero "Crowd Pleaser"
  SoTjYcVhhOs: 'vq35hr-2007', // 2.5" cold air intakes
  eMWBhS441VI: 'vq35hr-2007', // Un video en la lluvia
  '3i_D2AVUWb0': 'vq35hr-2007', // 350Z Navideño
  GKfpkUTynGI: 'vq35hr-2007', // Nissan 350Z Navideño
};

// Rules read the title in lower case and without accents.

// Both cars, a group of them, or someone else's: never filed under one 350Z.
const SHARED =
  /\b(duo|dual|dos 350z|mis 350z|los 350z|350z[’']?s|lineup|squad|legado|genealogico|comparativas?|diferencias?|reunion|reu|meet|amigo|panas|nightblue|impostor)\b/;
const OTHER_CARS =
  /\b(silvia|zilvia|\d*sx\w*|s1[345]|s-chassis|acura\w*|datsun\w*|2[46]0z|370z|gtr\w*|r3[2345]|skyline\w*|supra\w*|2jz|rx-?[78]\w*|subaru\w*|porsche\w*|gt4rs|mustang\w*|camaro|corvettes?|challenger\w*|dodge|ford\w*|mclaren|audi|bmw|mercedes|abarth\w*|mini\w*|nash|mitsubishi\w*|eclipses?|astonmartin|nuevo z)\b/;

const SIGNALS: Record<Exclude<VideoCar, 'other'>, RegExp> = {
  // Grey, manual, with the wing and the katana shifter.
  'vq35de-2003': /\b(vq35de|2003|gris|gr[ea]y|silverstone|manual|std|sdt|sincronizadores|palanca|katana|aleron|inyectores|cinta termica)\b/,
  // Pearl white, "Beluga".
  'vq35hr-2007': /\b(vq35hr|hr|2007|beluga|blanco|white|perla|pearl)\b/,
};

// The Tomei exhaust is on the 2007 today, but the 2023 and 2024 uploads show it
// on the 2003. The white car first appears on the channel in October 2025.
const WHITE_CAR_SINCE = '2025-10-01';

function carOf({ id, title, publishedAt }: { id: string; title: string; publishedAt: string }): VideoCar {
  if (MANUAL_AUTO_OVERRIDES[id]) return MANUAL_AUTO_OVERRIDES[id];

  const text = title.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  if (SHARED.test(text) || OTHER_CARS.test(text)) return 'other';

  const is2003 = SIGNALS['vq35de-2003'].test(text);
  const is2007 = SIGNALS['vq35hr-2007'].test(text);
  if (is2003 && is2007) return 'other';
  if (is2003) return 'vq35de-2003';
  if (is2007) return 'vq35hr-2007';
  if (/\btomei\b/.test(text)) return publishedAt < WHITE_CAR_SINCE ? 'vq35de-2003' : 'vq35hr-2007';
  // A plain "350Z" could be either one.
  return 'other';
}

export const AUTO_VIDEOS: Video[] = latest.autoVideos.map((video) => ({
  id: video.id,
  title: video.title,
  publishedAt: video.publishedAt,
  url: video.kind === 'video' ? `https://www.youtube.com/watch?v=${video.id}` : `https://www.youtube.com/shorts/${video.id}`,
  category: 'auto',
  kind: video.kind === 'video' ? 'video' : 'short',
  car: carOf(video),
}));
