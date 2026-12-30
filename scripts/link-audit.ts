/**
 * link-audit.ts
 * Audits internal links on built HTML: every href must resolve to an existing
 * route file or be an allowed external/asset. Run: npm run audit:links
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, '.next', 'server', 'app');
const EXTERNAL_ALLOW = ['https://wa.me/', 'mailto:', 'https://trevsdesign.vercel.app', 'https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

function isExternal(h: string) { return h.startsWith('http') || h.startsWith('mailto:'); }
function allowed(h: string) { return EXTERNAL_ALLOW.some((a) => h.startsWith(a)); }
function isAsset(h: string) {
  return /^\/_next\//.test(h) || /\.(css|js|png|svg|webp|avif|jpg|jpeg|json|ico|xml|txt|woff2?)($|\?)/.test(h);
}

const errors: string[] = [];
const checked = new Set<string>();

function check(href: string, from: string) {
  if (!href || href.startsWith('#')) return;
  if (isExternal(href)) { if (!allowed(href)) errors.push(`${from}: external not allowed ${href}`); return; }
  if (isAsset(href)) return;
  const key = href + '|' + from;
  if (checked.has(key)) return;
  checked.add(key);

  const p = href.replace(/\?.*$/, '').replace(/#.*$/, '').replace(/\/$/, '') || '/';
  const segments = p.split('/').filter(Boolean);
  const matchesAt = (dir: string, i: number): boolean => {
    const page = path.join(dir, 'page.tsx');
    const pageJs = path.join(dir, 'page.ts');
    if (i === segments.length) return fs.existsSync(page) || fs.existsSync(pageJs);
    if (!fs.existsSync(dir)) return false;
    const direct = path.join(dir, segments[i]);
    if (fs.existsSync(direct) && matchesAt(direct, i + 1)) return true;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory() && e.name.startsWith('[') && e.name.endsWith(']')) {
        if (matchesAt(path.join(dir, e.name), i + 1)) return true;
      }
    }
    return false;
  };
  if (!matchesAt(path.join(ROOT, 'src', 'app'), 0)) errors.push(`${from}: unresolved internal link ${href}`);
}

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const htmlFiles = walk(OUT);
if (!htmlFiles.length) {
  console.log('no .next/server/app HTML output; run `npm run build` first');
} else {
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    for (const h of hrefs) check(h, path.relative(ROOT, file));
  }
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
  console.log(`link audit: ok (${htmlFiles.length} pages, ${checked.size} links)`);
}
