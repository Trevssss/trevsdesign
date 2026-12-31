import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
const page = await context.newPage();
const BASE = process.env.BASE || 'http://localhost:3000';
const failures = [];
for (const route of ['/', '/work', '/services', '/pricing', '/estimate', '/contact', '/about', '/process', '/faq', '/notes', '/book', '/pay']) {
  await page.goto(BASE + route, { waitUntil: 'load' });
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  if (results.violations.length) {
    for (const v of results.violations) failures.push(`${route}: ${v.id} (${v.impact}) ${v.nodes.length} nodes - ${v.nodes[0]?.target?.join(' ')}`);
  }
}
await browser.close();
console.log(failures.length ? failures.join('\n') : 'a11y check: ok (wcag2a/aa on 12 pages)');
