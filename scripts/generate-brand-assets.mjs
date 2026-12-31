// Generates app icons, the share image background and the wall textures.
// Run: node scripts/generate-brand-assets.mjs
import sharp from 'sharp';
import fs from 'node:fs';

const WALL = '#86BEFF';
const INK = '#11100E';
fs.mkdirSync('public/wall', { recursive: true });

// Icon: a pasted sheet with a lifted corner and a T.
const icon = (s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="${s}" height="${s}"><rect width="512" height="512" fill="${WALL}"/><g transform="rotate(-6 256 256)"><path d="M136 96h240v232l-88 88H136z" fill="${INK}"/><path d="M376 328l-88 88v-88z" fill="#F4F2EC"/><path d="M176 144h160v44h-56v148h-48V188h-56z" fill="${WALL}"/></g></svg>`;
fs.writeFileSync('public/icon.svg', icon(512));
for (const s of [192, 512]) await sharp(Buffer.from(icon(s))).png().toFile(`public/icon-${s}.png`);
await sharp(Buffer.from(icon(180))).png().toFile('public/apple-icon.png');

// Grain tile: rough painted plaster, dark speckle on transparent. Tiles seamlessly.
const N = 512;
const raw = Buffer.alloc(N * N * 4);
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const layer = (cells) => {
  const g = Array.from({ length: cells * cells }, rnd);
  return (x, y) => {
    const fx = (x / N) * cells;
    const fy = (y / N) * cells;
    const x0 = Math.floor(fx);
    const y0 = Math.floor(fy);
    const s = (t) => t * t * (3 - 2 * t);
    const u = s(fx - x0);
    const v = s(fy - y0);
    const at = (p, q) => g[(q % cells) * cells + (p % cells)];
    return (at(x0, y0) * (1 - u) + at(x0 + 1, y0) * u) * (1 - v) + (at(x0, y0 + 1) * (1 - u) + at(x0 + 1, y0 + 1) * u) * v;
  };
};
const a = layer(6);
const b = layer(24);
const c = layer(90);
for (let y = 0; y < N; y++) {
  for (let x = 0; x < N; x++) {
    const n = a(x, y) * 0.45 + b(x, y) * 0.3 + c(x, y) * 0.25;
    const speck = rnd() > 0.994 ? 26 : 0;
    raw[(y * N + x) * 4 + 3] = Math.max(0, Math.round((n - 0.42) * 62)) + speck;
  }
}
await sharp(raw, { raw: { width: N, height: N, channels: 4 } }).webp({ quality: 60, alphaQuality: 60 }).toFile('public/wall/grain.webp');

// Poster textures for the wall. The hero poster fills the screen, so it stays large.
const P = 'public/portfolio-assets/';
for (const f of ['misunderstood-editorial', 'why-nigeria', 'shindys-skincare']) {
  await sharp(`${P}${f}.webp`).resize({ width: 760 }).webp({ quality: 80 }).toFile(`public/wall/${f}.webp`);
}
await sharp(`${P}born-to-stand-out.webp`).resize({ width: 1400 }).webp({ quality: 80 }).toFile('public/wall/born-to-stand-out.webp');
