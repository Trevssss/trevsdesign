import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const OUT = process.env.SCREENSHOT_DIR || path.join(process.env.TEMP || '.', 'trevs-review');
fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.BASE || 'http://localhost:3000';
const ROUTES = [
  '/', '/work', '/work/misunderstood-editorial', '/services', '/services/web', '/services/care',
  '/pricing', '/estimate', '/contact', '/about', '/process', '/faq', '/notes',
  '/notes/logo-design-in-nigeria-what-should-a-fair-quote-include', '/book', '/pay', '/room', '/privacy', '/terms', '/offline',
  '/this-page-does-not-exist',
];
const SIZES = [{ w: 360, h: 800 }, { w: 1440, h: 900 }];
const only = process.argv[2] ? process.argv[2].split(',') : null;

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});
const issues = [];
for (const { w, h } of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') issues.push(`${w}px console: ${m.text()}`); });
  page.on('pageerror', (e) => issues.push(`${w}px pageerror: ${e.message}`));
  for (const route of only ?? ROUTES) {
    const res = await page.goto(BASE + route, { waitUntil: 'networkidle' });
    if (route !== '/this-page-does-not-exist' && res && res.status() >= 400) issues.push(`${w}px ${route}: HTTP ${res.status()}`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 2) issues.push(`${w}px ${route}: horizontal overflow ${overflow}px`);
    const file = path.join(OUT, `${w}-${route === '/' ? 'home' : route.replace(/\//g, '_').replace(/^_/, '')}.png`);
    await page.screenshot({ path: file, fullPage: route === '/this-page-does-not-exist' });
    if (route === '/') {
      // Scroll through the machine run and capture each stage.
      const run = await page.evaluate(() => {
        const el = document.querySelector('.m-run');
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { top: r.top + window.scrollY, travel: el.offsetHeight - window.innerHeight };
      });
      if (run) {
        for (const f of [0.1, 0.3, 0.5, 0.7, 0.9]) {
          await page.evaluate((y) => window.scrollTo(0, y), run.top + run.travel * f);
          await page.waitForTimeout(1100);
          await page.screenshot({ path: path.join(OUT, `${w}-home-stage-${Math.round(f * 100)}.png`) });
        }
        await page.evaluate(() => window.scrollTo(0, 0));
      }
    }
  }
  await ctx.close();
}
await browser.close();
console.log(issues.length ? issues.join('\n') : `review shots: ok (${OUT})`);
