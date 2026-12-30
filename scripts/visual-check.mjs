import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const OUT = process.env.SCREENSHOT_DIR || path.join(process.env.TEMP || '.', 'trevs-screenshots');
fs.mkdirSync(OUT, { recursive: true });
const BASE = 'http://localhost:3000';
const ROUTES = ['/', '/work', '/pricing', '/contact', '/services', '/about'];
const SIZES = [{ w: 360, h: 800 }, { w: 768, h: 1024 }, { w: 1440, h: 900 }];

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
  for (const route of ROUTES) {
    await page.goto(BASE + route, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 2) issues.push(`${w}px ${route}: horizontal overflow ${overflow}px`);
    const file = path.join(OUT, `${w}-${route.replace(/\//g, 'home')}.png`);
    await page.screenshot({ path: file, fullPage: false });
  }
  await ctx.close();
}
await browser.close();
console.log(issues.length ? issues.join('\n') : `visual check: ok (${SIZES.length * ROUTES.length} screenshots in ${OUT})`);
