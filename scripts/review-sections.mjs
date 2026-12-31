import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.join(process.env.TEMP || '.', 'trevs-review-sections');
fs.mkdirSync(OUT, { recursive: true });
const BASE = 'http://localhost:3000';
const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
const issues = [];

// Desktop light: scroll to each home section and capture it.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => issues.push('pageerror: ' + e.message));
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  for (const [name, sel] of [['tray', '#work'], ['services', '#services'], ['panel', '#estimate'], ['operator', '#trevor'], ['start', '#start']]) {
    await page.locator(sel).scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT, `1440-${name}.png`) });
  }
  // Tray flip interaction
  await page.locator('#work').scrollIntoViewIfNeeded();
  await page.locator('.m-piece-flip').first().click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, '1440-tray-flipped.png') });

  // Name prefill -> start button -> contact message carries the business name
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.fill('#m-name', 'Ola Foods');
  const href = await page.locator('#m-start-btn').getAttribute('href');
  await page.goto(BASE + href, { waitUntil: 'networkidle' });
  const msg = await page.locator('textarea').first().inputValue().catch(() => '');
  if (!msg.includes('Ola Foods')) issues.push('contact prefill missing business name: ' + JSON.stringify(msg.slice(0, 80)));
  console.log('start href:', href, '| prefilled:', JSON.stringify(msg.slice(0, 60)));
  await ctx.close();
}

// Desktop dark theme home
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => { try { localStorage.setItem('trevs-theme', 'dark'); } catch {} });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, '1440-home-dark.png') });
  await page.locator('#estimate').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, '1440-panel-dark.png') });
  await ctx.close();
}

// Mobile: estimator and tray
{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  for (const [name, sel] of [['tray', '#work'], ['panel', '#estimate'], ['operator', '#trevor'], ['start', '#start']]) {
    await page.locator(sel).scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT, `360-${name}.png`) });
  }
  await page.goto(BASE + '/estimate', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, '360-estimate.png'), fullPage: false });
  await ctx.close();
}

console.log(issues.length ? issues.join('\n') : 'sections: ok');
await browser.close();
