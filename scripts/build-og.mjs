// Builds the 1200x630 link-preview cards in public/assets/og/, one per route.
// Run it by hand after changing a photo or a line below, then commit the JPGs:
//   node scripts/build-og.mjs
// It needs a connection: the site's font (Geist) comes from Google Fonts.
//
// Text always sits on the solid panel, never on the photo, so its contrast is
// known: every colour in INK clears WCAG AA (4.5:1), and the script checks it.
// sharp drops EXIF/GPS on output; the script checks that too.
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// macOS defaults to CoreText, which ignores `fontfile`. Read when sharp loads.
process.env.PANGOCAIRO_BACKEND = 'fontconfig';
const { default: sharp } = await import('sharp');

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const OUT = path.join(PUBLIC, 'assets/og');

const W = 1200;
const H = 630;
const PANEL = 640; // solid text panel; the photo takes the rest
const PAD = 72;
const BG = '#09090b';
const INK = { title: '#fafafa', kicker: '#f87171', body: '#d4d4d8' };

const CARDS = [
  { id: 'hub', kicker: 'Chihuahua, MX', title: 'JECC', body: 'Software Engineer, DJ & Producer, and Automotive Builder', photos: ['press/jecc-epicentro-foro.jpg', 'auto/350z-duo-front.webp'] },
  { id: 'tech', kicker: 'JECC / Code', title: 'Software Engineer', body: 'Web, Android, data and automation projects', photos: ['projects/deckcue.webp', 'projects/codi.webp'] },
  { id: 'dj', kicker: 'JECC / DJ & Producer', title: 'Press Kit & Booking', body: 'Tech House, House and Bass House from Chihuahua, MX', photos: ['press/jecc-epicentro-foro.jpg'] },
  { id: 'car', kicker: 'JECC / Cars', title: 'The VQ Lab', body: 'Two Nissan 350Z builds: VQ35DE and VQ35HR', photos: ['auto/350z-duo-front.webp'] },
  { id: 'media', kicker: 'JECC / Media', title: 'Visuals & Setup', body: 'Portraits, sneakers and studio gear', photos: ['press/broll-panorama-sunset.webp'] },
  { id: 'contact', kicker: 'JECC / Contact', title: 'Get in touch', body: 'Bookings, software projects and collaborations', photos: ['press/jecc-portrait.jpg'] },
];

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
for (const [name, color] of Object.entries(INK)) {
  const ratio = (luminance(color) + 0.05) / (luminance(BG) + 0.05);
  if (ratio < 4.5) throw new Error(`${name} is ${ratio.toFixed(2)}:1 on the panel, below WCAG AA`);
}

// Google Fonts answers non-browser clients with plain TTF, one file per weight.
async function downloadGeist(dir) {
  const get = async (url) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    return res;
  };
  const css = await (await get('https://fonts.googleapis.com/css2?family=Geist:wght@500;600')).text();
  const files = {};
  for (const [, weight, url] of css.matchAll(/font-weight: (\d+);[^}]*?url\(([^)]+\.ttf)\)/g)) {
    files[weight] = path.join(dir, `geist-${weight}.ttf`);
    await writeFile(files[weight], Buffer.from(await (await get(url)).arrayBuffer()));
  }
  if (!files[500] || !files[600]) throw new Error('Google Fonts did not return Geist as TTF');
  return files;
}

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

async function text(content, { size, color, weight = 500 }) {
  const { data, info } = await sharp({
    text: {
      text: `<span foreground="${color}" font_weight="${weight}">${escape(content)}</span>`,
      font: `Geist ${size}`,
      fontfile: fonts[weight],
      width: PANEL - PAD - 40,
      wrap: 'word',
      dpi: 72,
      rgba: true,
      spacing: 0,
    },
  }).png().toBuffer({ resolveWithObject: true });
  return { input: data, height: info.height };
}

const fontDir = await mkdtemp(path.join(os.tmpdir(), 'geist-'));
const fonts = await downloadGeist(fontDir);
await mkdir(OUT, { recursive: true });

for (const card of CARDS) {
  const photoH = Math.ceil(H / card.photos.length);
  const photos = await Promise.all(
    card.photos.map(async (src, i) => ({
      input: await sharp(path.join(PUBLIC, 'assets', src))
        .resize(W - PANEL, photoH, { fit: 'cover', position: card.photos.length > 1 && src.includes('epicentro') ? 'top' : 'centre' })
        .toBuffer(),
      left: PANEL,
      top: i * photoH,
    }))
  );
  const logo = await sharp(path.join(PUBLIC, 'logo-white.png')).resize({ height: 96 }).toBuffer();
  const kicker = await text(card.kicker, { size: 26, color: INK.kicker, weight: 600 });
  const title = await text(card.title, { size: card.id === 'hub' ? 128 : 72, color: INK.title, weight: 600 });
  const body = await text(card.body, { size: 32, color: INK.body });

  // Stacked from the bottom margin up.
  const bodyTop = H - PAD - body.height;
  const titleTop = bodyTop - 32 - title.height;
  const kickerTop = titleTop - 28 - kicker.height;

  const file = path.join(OUT, `${card.id}.jpg`);
  await sharp({ create: { width: W, height: H, channels: 3, background: BG } })
    .composite([
      ...photos,
      { input: logo, left: PAD, top: PAD },
      { input: kicker.input, left: PAD, top: kickerTop },
      { input: title.input, left: PAD, top: titleTop },
      { input: body.input, left: PAD, top: bodyTop },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(file);

  const meta = await sharp(file).metadata();
  if (meta.width !== W || meta.height !== H || meta.exif || meta.xmp || meta.iptc) throw new Error(`${file}: wrong size or leftover metadata`);
  console.log(`${card.id}.jpg ${meta.width}x${meta.height}`);
}

await rm(fontDir, { recursive: true });
