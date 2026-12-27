// Official catalog, newest first. Every link was checked against its title on the
// platform. Leave a platform out when there is no verified link: the release
// modal only shows buttons for the ones present.

import type { AssetPath, HttpsUrl } from './data';

export type Release = {
  title: string;
  // Square artwork, 640px, in public/assets/releases/.
  cover: AssetPath;
  spotify?: HttpsUrl;
  appleMusic?: HttpsUrl;
  // DistroKid HyperFollow page: links to every store.
  hyperFollow?: HttpsUrl;
};

export const DISCOGRAPHY: Release[] = [
  {
    title: 'No ID',
    cover: '/assets/releases/no-id.webp',
    spotify: 'https://open.spotify.com/track/13aDAtZj9ZqwSiC5W72Sic',
    appleMusic: 'https://music.apple.com/mx/album/no-id-single/1799407347',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/no-id',
  },
  {
    title: 'Samurai Speedwaves',
    cover: '/assets/releases/samurai-speedwaves.webp',
    spotify: 'https://open.spotify.com/album/35EaYxL2TKo4A7EwPB7G9e',
    appleMusic: 'https://music.apple.com/us/album/samurai-speedwaves-single/1710289570',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/samurai-speedwaves',
  },
  {
    title: 'Digital Destiny',
    cover: '/assets/releases/digital-destiny.webp',
    spotify: 'https://open.spotify.com/album/5O2v7UzRKHpZrLyl8T46kJ',
    appleMusic: 'https://music.apple.com/us/album/digital-destiny-single/1683903936',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/digital-destiny',
  },
  {
    title: 'Underground',
    cover: '/assets/releases/underground.webp',
    spotify: 'https://open.spotify.com/album/0iRi4Fo9yYgbrqDKPI9VuY',
    appleMusic: 'https://music.apple.com/us/album/underground-single/1634699152',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/underground',
  },
  {
    title: 'FAIRLADY',
    cover: '/assets/releases/fairlady.webp',
    appleMusic: 'https://music.apple.com/us/album/fairlady-single/1626674720',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/fairlady',
  },
  {
    title: 'Dimension',
    cover: '/assets/releases/dimension.webp',
    spotify: 'https://open.spotify.com/album/7M5knrtN2gp6FcxM3n0T7t',
    appleMusic: 'https://music.apple.com/us/album/dimension-single/1622075783',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/dimension',
  },
  {
    title: 'Imagination',
    cover: '/assets/releases/imagination.webp',
    spotify: 'https://open.spotify.com/album/6OAmGZxUtgBD47BvOZgnDe',
    appleMusic: 'https://music.apple.com/us/album/imagination-single/1615683951',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/imagination',
  },
  {
    title: "80's Disco",
    cover: '/assets/releases/80s-disco.webp',
    appleMusic: 'https://music.apple.com/us/album/80s-disco-single/1611655250',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/80s-disco',
  },
  {
    title: 'Redfields',
    cover: '/assets/releases/redfields.webp',
    spotify: 'https://open.spotify.com/album/3XpcGJiS2YXUrrrrQGRFjR',
    appleMusic: 'https://music.apple.com/us/album/redfields-single/1606485502',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/redfields',
  },
  {
    title: 'Galaxy',
    cover: '/assets/releases/galaxy.webp',
    spotify: 'https://open.spotify.com/album/0sIALBMhygdKwDfeyuY7Mz',
    appleMusic: 'https://music.apple.com/us/album/galaxy-single/1566471371',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/galaxy',
  },
  {
    title: 'Angelic',
    cover: '/assets/releases/angelic.webp',
    spotify: 'https://open.spotify.com/album/0AC8jtI6CDoSHEbTOn14PW',
    appleMusic: 'https://music.apple.com/us/album/angelic-single/1562534891',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/angelic',
  },
  {
    title: 'Gold Song',
    cover: '/assets/releases/gold-song.webp',
    spotify: 'https://open.spotify.com/album/26ukKOqII1NveFtbB4Fw92',
    appleMusic: 'https://music.apple.com/us/album/gold-song-single/1552597039',
  },
  {
    title: 'Like U',
    cover: '/assets/releases/like-u.webp',
    spotify: 'https://open.spotify.com/album/0JfyuefyIsQg1ju395dwr0',
    appleMusic: 'https://music.apple.com/us/album/like-u-single/1547208270',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/like-u',
  },
  {
    title: 'Take On The World',
    cover: '/assets/releases/take-on-the-world.webp',
    spotify: 'https://open.spotify.com/album/6Do9idPjJhsGE1EnCifuRl',
    appleMusic: 'https://music.apple.com/us/album/take-on-the-world-single/1685373273',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/take-on-the-world-2',
  },
  {
    title: 'Tonight Baby',
    cover: '/assets/releases/tonight-baby.webp',
    spotify: 'https://open.spotify.com/album/3l2arqckH6O30pTdc1W9NG',
    appleMusic: 'https://music.apple.com/us/album/tonight-baby-single/1685328157',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/tonight-baby',
  },
  {
    title: 'Step It Up',
    cover: '/assets/releases/step-it-up.webp',
    spotify: 'https://open.spotify.com/album/4PEJoZ2Cft0d4xDBvu0X79',
    appleMusic: 'https://music.apple.com/us/album/step-it-up-single/1685356611',
  },
  {
    title: 'Stand With You (feat. future)',
    cover: '/assets/releases/stand-with-you.webp',
    spotify: 'https://open.spotify.com/album/7HH8BXdD7K8bZupghaapGS',
    appleMusic: 'https://music.apple.com/us/album/stand-with-you-feat-future-single/1685357571',
  },
  {
    title: 'TMIC',
    cover: '/assets/releases/tmic.webp',
    spotify: 'https://open.spotify.com/album/3vCvA5TXCRor7gwJV3MCan',
    appleMusic: 'https://music.apple.com/mx/album/tmic/1685342903',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/tmic',
  },
  {
    title: 'you',
    cover: '/assets/releases/you.webp',
    spotify: 'https://open.spotify.com/album/2YDmH0vDzjFL9bmdlNN06G',
    appleMusic: 'https://music.apple.com/us/album/you-single/1685328569',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/you',
  },
  {
    title: 'Moving Higher',
    cover: '/assets/releases/moving-higher.webp',
    spotify: 'https://open.spotify.com/album/3cmrkEoM1E7tpuEKv1dno8',
    appleMusic: 'https://music.apple.com/us/album/moving-higher-single/1685328349',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/moving-higher',
  },
  {
    title: 'Sin Tu Amor',
    cover: '/assets/releases/sin-tu-amor.webp',
    spotify: 'https://open.spotify.com/album/6EgnImAFhOJHhBtfOZ1DOH',
    appleMusic: 'https://music.apple.com/us/album/sin-tu-amor-single/1685328308',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/sin-tu-amor',
  },
  {
    title: 'Lucky Red',
    cover: '/assets/releases/lucky-red.webp',
    spotify: 'https://open.spotify.com/album/1IrEYcOmqjJ7VFOQMyNBPb',
    appleMusic: 'https://music.apple.com/us/album/lucky-red-single/1685311327',
  },
  {
    title: 'SYNC',
    cover: '/assets/releases/sync.webp',
    appleMusic: 'https://music.apple.com/us/album/sync-ep/1685311424',
    hyperFollow: 'https://distrokid.com/hyperfollow/jecc/sync',
  },
];
