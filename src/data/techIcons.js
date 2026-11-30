/**
 * Technology icons (Simple Icons, CC0) + brand colours, shared by the tech
 * tags, the 2D hero badges and the 3D hero tiles. Paths use a 24×24 viewBox.
 */
import {
  siAndroid,
  siAndroidstudio,
  siConfluence,
  siCpanel,
  siCss,
  siDart,
  siDocker,
  siDotnet,
  siExpo,
  siFastapi,
  siFirebase,
  siFlutter,
  siFlyway,
  siGit,
  siGithub,
  siGithubactions,
  siGooglemaps,
  siGreensock,
  siHtml5,
  siJavascript,
  siJira,
  siJsonwebtokens,
  siKeycloak,
  siKotlin,
  siLaravel,
  siMariadb,
  siMinio,
  siMysql,
  siNetlify,
  siNextdotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siSpringboot,
  siSupabase,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVscodium,
} from './simpleIcons.generated';

/** Glyphs for brands Simple Icons no longer ships, and generic marks (Material Design Icons, Apache-2.0). */
const CLOUD =
  'M6.5,20Q4.22,20 2.61,18.43 1,16.85 1,14.58 1,12.63 2.17,11.1 3.35,9.57 5.25,9.15 5.88,6.85 7.75,5.43 9.63,4 12,4 14.93,4 16.96,6.04 19,8.07 19,11 20.73,11.2 21.86,12.5 23,13.78 23,15.5 23,17.38 21.69,18.69 20.38,20 18.5,20Z';
const CODE =
  'M14.6,16.6L19.2,12L14.6,7.4L16,6L22,12L16,18L14.6,16.6M9.4,16.6L4.8,12L9.4,7.4L8,6L2,12L8,18L9.4,16.6Z';
const BRANCH =
  'M13,14C9.64,14 8.54,15.35 8.18,16.24C9.25,16.7 10,17.76 10,19A3,3 0 0,1 7,22A3,3 0 0,1 4,19C4,17.69 4.83,16.58 6,16.17V7.83C4.83,7.42 4,6.31 4,5A3,3 0 0,1 7,2A3,3 0 0,1 10,5C10,6.31 9.17,7.42 8,7.83V13.12C8.88,12.47 10.16,12 12,12C14.67,12 15.56,10.66 15.85,9.77C14.77,9.32 14,8.25 14,7A3,3 0 0,1 17,4A3,3 0 0,1 20,7C20,8.34 19.12,9.5 17.91,9.86C17.65,11.29 16.68,14 13,14M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M17,6A1,1 0 0,0 16,7A1,1 0 0,0 17,8A1,1 0 0,0 18,7A1,1 0 0,0 17,6Z';
const DATABASE =
  'M12,3C7.58,3 4,4.79 4,7C4,9.21 7.58,11 12,11C16.42,11 20,9.21 20,7C20,4.79 16.42,3 12,3M4,9V12C4,14.21 7.58,16 12,16C16.42,16 20,14.21 20,12V9C20,11.21 16.42,13 12,13C7.58,13 4,11.21 4,9M4,14V17C4,19.21 7.58,21 12,21C16.42,21 20,19.21 20,17V14C20,16.21 16.42,18 12,18C7.58,18 4,16.21 4,14Z';

const si = (icon, hex = icon.hex) => ({ title: icon.title, hex: `#${hex}`, path: icon.path });

/** Black/near-black brand marks read as dull grey on tags: give tags a light neutral base. */
const NEUTRAL_TAG = '#CBD5E1';

export const TECH = {
  java: { title: 'Java', hex: '#E76F00', path: siOpenjdk.path },
  spring: si(siSpringboot),
  react: si(siReact),
  nextjs: { ...si(siNextdotjs), tagHex: NEUTRAL_TAG },
  typescript: si(siTypescript),
  javascript: si(siJavascript),
  docker: si(siDocker, '2496ED'),
  aws: { title: 'AWS', hex: '#FF9900', path: CLOUD },
  postgresql: si(siPostgresql),
  git: si(siGit),
  github: { ...si(siGithub), tagHex: NEUTRAL_TAG },
  githubactions: si(siGithubactions),
  python: si(siPython),
  fastapi: si(siFastapi),
  keycloak: si(siKeycloak, '4D9BD6'),
  php: si(siPhp),
  mysql: si(siMysql),
  mariadb: si(siMariadb, 'C0765A'),
  cpanel: si(siCpanel),
  laravel: si(siLaravel),
  flyway: si(siFlyway),
  jwt: si(siJsonwebtokens, 'D63AFF'),
  tailwind: si(siTailwindcss),
  minio: si(siMinio),
  flutter: si(siFlutter),
  dart: si(siDart),
  firebase: si(siFirebase, 'FFA000'),
  googlemaps: si(siGooglemaps),
  supabase: si(siSupabase),
  kotlin: si(siKotlin),
  android: si(siAndroid),
  androidstudio: si(siAndroidstudio),
  threejs: { ...si(siThreedotjs), tagHex: NEUTRAL_TAG },
  gsap: si(siGreensock),
  expo: { ...si(siExpo), tagHex: NEUTRAL_TAG },
  html: si(siHtml5),
  css: si(siCss),
  dotnet: si(siDotnet),
  postman: si(siPostman),
  jira: si(siJira),
  confluence: si(siConfluence, '1868DB'),
  netlify: si(siNetlify, '00C7B7'),
  vscode: { ...si(siVscodium), title: 'VS Code', hex: '#2F80ED' },
  code: { title: 'Code', hex: '#6366F1', path: CODE },
  branch: { title: 'Git branch', hex: '#F05032', path: BRANCH },
  database: { title: 'Database', hex: '#8B5CF6', path: DATABASE },
};

/** First matching rule wins; checked against the lower-cased tag text. */
const RULES = [
  [/react native|expo/, 'react'],
  [/next\.?js|nextauth/, 'nextjs'],
  [/react/, 'react'],
  [/typescript/, 'typescript'],
  [/javascript/, 'javascript'],
  [/spring/, 'spring'],
  [/^java\b|^java$/, 'java'],
  [/kotlin|android \(kotlin\)/, 'kotlin'],
  [/android studio/, 'androidstudio'],
  [/android/, 'android'],
  [/docker/, 'docker'],
  [/\baws\b/, 'aws'],
  [/postgres/, 'postgresql'],
  [/mysql|mariadb/, 'mysql'],
  [/oracle|^sql$/, 'database'],
  [/github actions/, 'githubactions'],
  [/^git$/, 'git'],
  [/python/, 'python'],
  [/fastapi/, 'fastapi'],
  [/keycloak|oauth/, 'keycloak'],
  [/laravel|blade/, 'laravel'],
  [/php|osclass/, 'php'],
  [/cpanel/, 'cpanel'],
  [/flyway/, 'flyway'],
  [/\bjwt\b/, 'jwt'],
  [/tailwind/, 'tailwind'],
  [/minio/, 'minio'],
  [/flutter/, 'flutter'],
  [/dart/, 'dart'],
  [/firebase/, 'firebase'],
  [/google maps/, 'googlemaps'],
  [/supabase/, 'supabase'],
  [/three\.?js/, 'threejs'],
  [/gsap/, 'gsap'],
  [/html/, 'html'],
  [/css/, 'css'],
  [/c#/, 'dotnet'],
  [/postman/, 'postman'],
  [/jira/, 'jira'],
  [/confluence/, 'confluence'],
  [/netlify/, 'netlify'],
  [/vs ?code/, 'vscode'],
  [/rest(ful)? api/, 'code'],
];

export function techKey(label) {
  const text = label.toLowerCase().trim();
  const hit = RULES.find(([re]) => re.test(text));
  return hit ? hit[1] : null;
}

/* ---------- Contrast-safe tag colours (WCAG AA ≥ 4.5:1) ---------- */

const hexToRgb = (hex) => {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const rgbToHex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const lum = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

// Must match --surface in index.css for each theme.
const SURFACE = { light: hexToRgb('#ffffff'), dark: hexToRgb('#0f152b') };
const TARGET = 4.6;

function themeColors(hex, theme) {
  const brand = hexToRgb(hex);
  const surface = SURFACE[theme];
  const bg = mix(surface, brand, theme === 'light' ? 0.1 : 0.16);
  const towards = theme === 'light' ? [0, 0, 0] : [255, 255, 255];
  let fg = brand;
  for (let t = 0; t <= 1 && contrast(fg, bg) < TARGET; t += 0.04) fg = mix(brand, towards, t);
  const border = mix(surface, brand, theme === 'light' ? 0.28 : 0.34);
  return { fg: rgbToHex(fg), bg: rgbToHex(bg), border: rgbToHex(border) };
}

const cache = new Map();

/** CSS custom properties for a brand-tinted tag in both themes. */
export function brandVars(hex) {
  if (!cache.has(hex)) {
    const l = themeColors(hex, 'light');
    const d = themeColors(hex, 'dark');
    cache.set(hex, {
      '--tf-l': l.fg,
      '--tb-l': l.bg,
      '--tbr-l': l.border,
      '--tf-d': d.fg,
      '--tb-d': d.bg,
      '--tbr-d': d.border,
    });
  }
  return cache.get(hex);
}

/* ---------- Hero tiles / badges ---------- */

/** Tile body colours where the brand mark isn't a single solid colour. */
const TILE_BODY = {
  java: '#E76F00',
  nextjs: '#111111',
  aws: '#232F3E',
  code: '#7C3AED',
  git: '#F05032',
};

/** Body + glyph colour for a hero tile/badge (glyph ≥ 3:1 against the body). */
export function tileColors(key) {
  const body = TILE_BODY[key] ?? TECH[key].hex;
  if (key === 'aws') return { body, glyph: '#FF9900' };
  const onLight = contrast([255, 255, 255], hexToRgb(body)) < 2.2;
  return { body, glyph: onLight ? '#0b1020' : '#ffffff' };
}
