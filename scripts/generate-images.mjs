/**
 * generate-images.mjs
 * Generates responsive WebP/AVIF derivatives of portfolio source images,
 * keeping width/height metadata for next/image. Run before build:
 *   npm run gen:images
 */

import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'legacy-site', 'portfolio-assets');
const DEST = path.join(ROOT, 'public', 'portfolio-assets');

const MAP = {
  'Beige and Brown Bold Editorial Streetwear Fashion Poster (1).jpg': ['misunderstood-editorial', 1400, 1980],
  'Red White Bold Fashion Collection Poster.jpg': ['born-to-stand-out', 1400, 1980],
  'Black White Modern New Collection Poster (Portrait).jpg': ['why-nigeria', 1400, 1980],
  "Shindy's Skincare.jpg": ['shindys-skincare', 1400, 788],
  'hero-quant.jpg': ['quant-interface', 1376, 768],
};

async function main() {
  fs.mkdirSync(DEST, { recursive: true });
  for (const [src, [slug, w, h]] of Object.entries(MAP)) {
    const srcPath = path.join(SRC, src);
    if (!fs.existsSync(srcPath)) {
      console.warn(`missing source: ${srcPath}`);
      continue;
    }
    const img = sharp(srcPath);
    const metadata = await img.metadata();
    // Only resize if source differs from target dims (keep aspect by fit inside).
    const webp = await img.clone().resize(w, h, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    const avif = await img.clone().resize(w, h, { fit: 'inside', withoutEnlargement: true }).avif({ quality: 82 }).toBuffer();
    fs.writeFileSync(path.join(DEST, `${slug}.webp`), webp);
    fs.writeFileSync(path.join(DEST, `${slug}.avif`), avif);
    console.log(`${slug}: ${metadata.width}x${metadata.height} -> ${w}x${h} webp=${webp.length.toLocaleString()} avif=${avif.length.toLocaleString()} bytes`);
  }
  console.log('done');
}

main().catch((err) => { console.error(err); process.exit(1); });
