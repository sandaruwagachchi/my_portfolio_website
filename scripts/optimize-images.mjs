/**
 * Generates optimised, responsive images for the portfolio.
 *
 *   npm run images
 *
 * Sources (replace these files and re-run to swap photos):
 *   public/images/sandaru-1.jpg   → hero portrait
 *
 * The portrait is only cropped (4:5, face centred) and resized with Lanczos3,
 * in a single pass from the source. No sharpening, filters or colour changes;
 * output is tagged sRGB so skin tones render the same in every browser.
 */
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const pub = (...p) => path.join(ROOT, 'public', ...p);

/**
 * Hero widths. The largest variant is the native width of the 4:5 crop
 * (never upscaled), so it is computed from the source at run time.
 */
const HERO_WIDTHS = [480, 840];
const HERO_MAX_WIDTH = 1260;

async function heroPortrait() {
  const src = pub('images', 'sandaru-1.jpg');
  const { width, height } = await sharp(src).rotate().metadata();

  // Largest centred 4:5 region of the source.
  const cropW = Math.min(width, Math.floor((height * 4) / 5));
  const cropH = Math.round((cropW * 5) / 4);
  const region = {
    left: Math.round((width - cropW) / 2),
    top: Math.max(0, Math.round((height - cropH) / 2)),
    width: cropW,
    height: cropH,
  };

  const maxW = Math.min(HERO_MAX_WIDTH, cropW);
  const widths = [...HERO_WIDTHS.filter((w) => w < maxW), maxW];

  for (const w of widths) {
    const h = Math.round((w * 5) / 4);
    const pipeline = sharp(src)
      .rotate()
      .extract(region)
      .resize({ width: w, height: h, kernel: sharp.kernel.lanczos3, fit: 'fill' })
      .withIccProfile('srgb');

    await pipeline.clone().avif({ quality: 60, effort: 6, chromaSubsampling: '4:4:4' }).toFile(pub('images', `sandaru-1-${w}.avif`));
    await pipeline.clone().webp({ quality: 88, effort: 6, smartSubsample: true }).toFile(pub('images', `sandaru-1-${w}.webp`));
    await pipeline.clone().jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(pub('images', `sandaru-1-${w}.jpg`));
  }

  console.log(`✓ hero portrait: ${widths.join(', ')}w (crop ${cropW}×${cropH} from ${width}×${height})`);
  return widths;
}

async function ogImage() {
  const W = 1200;
  const H = 630;
  const photo = await sharp(pub('images', 'sandaru-1.jpg'))
    .resize({ width: 560, height: 630, fit: 'cover', position: 'centre' })
    .toBuffer();

  const text = `
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="a" cx="0.15" cy="0.1" r="0.7"><stop offset="0" stop-color="#6366f1" stop-opacity=".35"/><stop offset="1" stop-color="#6366f1" stop-opacity="0"/></radialGradient>
      <radialGradient id="b" cx="0.4" cy="1" r="0.6"><stop offset="0" stop-color="#22d3ee" stop-opacity=".22"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>
      <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#a5b4fc"/><stop offset=".5" stop-color="#c084fc"/><stop offset="1" stop-color="#67e8f9"/></linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="#070b18"/>
    <rect width="100%" height="100%" fill="url(#a)"/>
    <rect width="100%" height="100%" fill="url(#b)"/>
    <text x="72" y="236" font-family="Helvetica Neue, Arial, sans-serif" font-size="50" font-weight="700" fill="url(#t)">Sandaru Wagachchi</text>
    <text x="72" y="300" font-family="Helvetica Neue, Arial, sans-serif" font-size="30" font-weight="500" fill="#c3c9d4">Software Engineer</text>
    <text x="72" y="372" font-family="Menlo, monospace" font-size="19" fill="#a5b4fc">Java · Spring Boot · Next.js · React Native</text>
    <text x="72" y="470" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" fill="#34d399">● Open to Associate Software Engineer roles</text>
  </svg>`;

  const logo = await sharp(Buffer.from(LOGO_SVG), { density: 576 }).resize(72, 72).png().toBuffer();
  await sharp(Buffer.from(text))
    .composite([
      { input: photo, left: W - 560, top: 0 },
      { input: logo, left: 72, top: 96 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(pub('og-image.jpg'));
  console.log('✓ og-image.jpg');
}

/** "SW_" ligature monogram: keep in sync with src/components/Logo.jsx. */
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="4" y1="2" x2="60" y2="62" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#6366F1"/><stop offset=".52" stop-color="#8B5CF6"/><stop offset="1" stop-color="#22D3EE"/>
    </linearGradient>
    <linearGradient id="h" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="15" fill="url(#g)"/>
  <rect width="64" height="64" rx="15" fill="url(#h)"/>
  <rect x=".75" y=".75" width="62.5" height="62.5" rx="14.25" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/>
  <path d="M11.5 39.5c1.4 2.4 3.9 3.8 6.6 3.8 3.7 0 6.3-2.3 6.3-5.6 0-3.6-2.6-5-6.2-6.2-3.2-1.1-5.9-2.4-5.9-5.6 0-2.9 2.4-5 5.6-5h11.6l4 22.3 4.7-15.3 4.7 15.3 4-22.3" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="47.5" y="44" width="8" height="3.6" rx="1.8" fill="#fff" fill-opacity=".85"/>
</svg>
`;

async function icons() {
  await writeFile(pub('favicon.svg'), LOGO_SVG);
  const svg = Buffer.from(LOGO_SVG);
  await sharp(svg, { density: 576 }).resize(32, 32).png().toFile(pub('favicon-32.png'));
  // Apple touch icons are shown full-bleed (iOS rounds the corners itself).
  const square = Buffer.from(LOGO_SVG.replaceAll('rx="15"', 'rx="0"').replace(/<rect x=".75"[^>]*\/>/, ''));
  await sharp(square, { density: 576 }).resize(180, 180).png().toFile(pub('apple-touch-icon.png'));
  console.log('✓ favicons');
}

await heroPortrait();
await ogImage();
await icons();
