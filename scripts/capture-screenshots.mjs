/**
 * Captures fresh above-the-fold desktop screenshots of the live project sites
 * and exports them as exact-size 16:10 WebP files for the project cards.
 *
 *   npm run screenshots
 *
 * Uses your installed Google Chrome through playwright-core (no browser download).
 * Raw captures are kept in .screenshots/ (git-ignored); exports go to public/projects/.
 */
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const RAW = path.join(ROOT, '.screenshots');
const OUT = path.join(ROOT, 'public', 'projects');

const SITES = [
  { id: 'beautlyai', url: 'https://beautlyai.viralgaraj.com/' },
  { id: 'antiquelion', url: 'https://antiquelion.com/' },
  // LearnIQ (spaizetrans.com) is behind a login: its card uses a manual dashboard
  // screenshot (.screenshots/learniq-dashboard-source.png), so it isn't captured here.
  { id: 'bedeck', url: 'https://bedeckinternational.lk/' },
];

const DESKTOP = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
const DESKTOP_WIDTHS = [640, 1280, 1920]; // 16:10

/** Common cookie banners, consent dialogs, chat and WhatsApp widgets. */
const HIDE_CSS = `
  [id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i],
  [class*="gdpr" i], [id*="onetrust" i], [class*="cc-window"], .cc-banner,
  [id*="intercom" i], [class*="intercom" i], #crisp-chatbox, [class*="crisp-client"],
  iframe[src*="tawk"], [id*="tawk" i], [class*="tawk" i], [id*="hubspot-messages" i],
  [class*="whatsapp" i], [id*="whatsapp" i], a[href*="wa.me"], a[href*="api.whatsapp"],
  [class*="chat-widget" i], [id*="chat-widget" i], [class*="livechat" i],
  [class*="newsletter-popup" i], [class*="popup-overlay" i], [aria-modal="true"]
  { display: none !important; visibility: hidden !important; }
  html, body { overflow: hidden !important; }
  *, *::before, *::after { caret-color: transparent !important; }
`;

/**
 * Generic clean-up for anything the selectors missed: hide fixed/sticky elements
 * that sit in the lower half of the screen (floating buttons, bottom banners) and
 * full-screen overlays (modals). Top navigation bars are left alone.
 */
async function hideOverlays(page) {
  await page.evaluate(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const coversScreen = r.width >= vw * 0.6 && r.height >= vh * 0.6;
      const floatingLow = r.top > vh * 0.5;
      if (coversScreen || floatingLow) el.style.setProperty('display', 'none', 'important');
    }
  });
}

async function capture(browser, site, profile, name) {
  const context = await browser.newContext({ ...profile, reducedMotion: 'no-preference' });
  const page = await context.newPage();
  await page.goto(site.url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: HIDE_CSS });
  await page.waitForTimeout(1500); // let entrance animations settle
  await hideOverlays(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  const file = path.join(RAW, `${site.id}-${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  await context.close();
  return file;
}

async function exportWebp(src, base, widths, aspect) {
  for (const w of widths) {
    const h = Math.round(w / aspect);
    await sharp(src)
      .resize({ width: w, height: h, fit: 'cover', position: 'top', kernel: sharp.kernel.lanczos3 })
      .webp({ quality: 88, effort: 6, smartSubsample: true })
      .toFile(`${base}-${w}.webp`);
  }
}

await mkdir(RAW, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });

for (const site of SITES) {
  try {
    const desktop = await capture(browser, site, DESKTOP, 'desktop');
    await exportWebp(desktop, path.join(OUT, `${site.id}`), DESKTOP_WIDTHS, 16 / 10);
    console.log(`✓ ${site.id}`);
  } catch (err) {
    console.error(`✗ ${site.id}: ${err.message}`);
    process.exitCode = 1;
  }
}

await browser.close();
