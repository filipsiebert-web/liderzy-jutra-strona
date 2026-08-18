/**
 * Generates the social share cards in public/og/ — one per locale.
 *
 * These are static assets committed to the repo, not built on every `astro build`:
 * they change only when the brand or the taglines change. Re-run with
 * `bun run og` after editing either.
 *
 * The card is the site's own brand lockup on the dark theme background, so the
 * artwork is pulled from the same two sources the site uses rather than redrawn:
 *   - src/assets/logo-mark.webp — the chameleon, an alpha mask painted with the accent
 *   - src/components/Logo.astro — the "Liderzy Jutra" wordmark, as vector paths
 * The accent is frozen at the default green here; a share card cannot follow the
 * runtime palette picker.
 */
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));

// Frozen copies of the dark-theme tokens in src/styles/global.css.
const ACCENT = '#10b981';
const ACCENT_INK = '#45c89d'; // color-mix(accent 78%, #fff 22%) — the dark-theme wordmark
const BG = '#0b1120';
const FG = '#e2e8f0';
const MUTED = '#94a3b8';

const W = 1200;
const H = 630;

const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const cards = {
  pl: {
    tagline: 'Kształtujemy Liderów Jutra w erze AI',
    sub: 'Bezpłatne warsztaty dla szkół w całej Polsce',
  },
  en: {
    tagline: 'Shaping the Leaders of Tomorrow in the AI era',
    sub: 'Free on-site workshops for schools across Poland',
  },
  ua: {
    tagline: 'Формуємо Лідерів Завтрашнього Дня в еру ШІ',
    sub: 'Безкоштовні воркшопи для шкіл по всій Польщі',
  },
};

const escapeXml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Shrinks a line until it clears the side margins. The Ukrainian taglines run
 * ~20% longer than the Polish ones, so a fixed size overflows for one locale or
 * looks timid for the rest. 0.55em/0.5em are Helvetica's rough average advance
 * for bold/regular — close enough when the only decision is "shrink or don't".
 */
const fitSize = (text, max, maxWidth, bold) =>
  Math.min(max, Math.floor(maxWidth / (text.length * (bold ? 0.55 : 0.5))));

/** Lifts the wordmark paths out of Logo.astro so the card never drifts from the site. */
async function wordmark() {
  const src = await readFile(new URL('../src/components/Logo.astro', import.meta.url), 'utf8');
  const svg = src.match(/<svg[\s\S]*?viewBox="([^"]+)"[\s\S]*?>([\s\S]*?)<\/svg>/);
  if (!svg) throw new Error('Could not find the wordmark <svg> in Logo.astro');
  return {
    viewBox: svg[1],
    body: svg[2].replace(/var\(--logo-word\)/g, ACCENT_INK),
  };
}

/** The chameleon ships as an alpha mask, so paint a solid accent through it. */
async function chameleon(width) {
  const mask = await sharp(new URL('../src/assets/logo-mark.webp', import.meta.url).pathname)
    .resize({ width })
    .toBuffer();
  const { height } = await sharp(mask).metadata();
  return sharp({
    create: { width, height, channels: 4, background: ACCENT },
  })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();
}

// The lockup is one box: the mark fills it and the wordmark sits on top.
const LOCKUP_W = 520;
const LOCKUP_RATIO = 318 / 529.5;
const LOCKUP_H = Math.round(LOCKUP_W * LOCKUP_RATIO);
const LOCKUP_X = Math.round((W - LOCKUP_W) / 2);
const LOCKUP_Y = 96;

async function build(lang, { tagline, sub }) {
  const word = await wordmark();

  const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="glow" cx="50%" cy="34%" r="62%">
      <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.26"/>
      <stop offset="55%" stop-color="${ACCENT}" stop-opacity="0.07"/>
      <stop offset="100%" stop-color="${ACCENT}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="1.6" cy="1.6" r="1.6" fill="#ffffff" fill-opacity="0.05"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect width="${W}" height="${H}" fill="url(#dots)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect x="0" y="${H - 10}" width="${W}" height="10" fill="${ACCENT}"/>
</svg>`);

  const lockupWordmark = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${LOCKUP_W}" height="${LOCKUP_H}" viewBox="${word.viewBox}">${word.body}</svg>`,
  );

  const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <text x="${W / 2}" y="500" text-anchor="middle" font-family="${FONT}" font-size="${fitSize(tagline, 46, 1000, true)}" font-weight="700" fill="${FG}">${escapeXml(tagline)}</text>
  <text x="${W / 2}" y="556" text-anchor="middle" font-family="${FONT}" font-size="${fitSize(sub, 30, 1000, false)}" fill="${MUTED}">${escapeXml(sub)}</text>
</svg>`);

  const out = new URL(`../public/og/og-${lang}.png`, import.meta.url);
  await sharp(background)
    .composite([
      { input: await chameleon(LOCKUP_W), left: LOCKUP_X, top: LOCKUP_Y },
      { input: lockupWordmark, left: LOCKUP_X, top: LOCKUP_Y },
      { input: text, left: 0, top: 0 },
    ])
    .png()
    .toBuffer()
    .then((buf) => writeFile(out, buf));

  return out;
}

await mkdir(new URL('../public/og/', import.meta.url), { recursive: true });
for (const [lang, card] of Object.entries(cards)) {
  const out = await build(lang, card);
  console.log(`  ${out.pathname.replace(root, '')}`);
}
