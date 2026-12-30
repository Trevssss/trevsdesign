import { chromium } from '@playwright/test';

const BASE = 'http://localhost:3000';
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const issues = [];
page.on('pageerror', (e) => issues.push('pageerror: ' + e.message));

// Menu opens with poster previews beside links
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.getByRole('button', { name: 'Open menu' }).click();
const menuPosters = await page.locator('.full-menu-poster img').count();
if (menuPosters < 8) issues.push(`menu posters: ${menuPosters}`);
await page.getByRole('button', { name: 'Close menu' }).first().click();

// Dark mode toggle
await page.getByRole('button', { name: 'Switch light table / dark table' }).click();
const dark = await page.evaluate(() => document.documentElement.dataset.theme);
if (dark !== 'dark') issues.push('dark toggle failed');
await page.getByRole('button', { name: 'Switch light table / dark table' }).click();

// Estimator flow on home -> four options and share link
await page.locator('#estimate').scrollIntoViewIfNeeded();
await page.getByRole('button', { name: 'Website development' }).first().click();
await page.getByRole('button', { name: 'Next' }).first().click();
await page.getByRole('button', { name: 'Next' }).first().click();
await page.getByRole('button', { name: 'See estimate' }).first().click();
const optionCount = await page.locator('#estimate .option-card').count();
if (optionCount !== 4) issues.push(`estimator options: ${optionCount}`);
const ticketPrice = await page.locator('#estimate .ticket-total .price').innerText();
if (!ticketPrice.includes('₦')) issues.push('estimator price missing naira');

// Pricing ruled row expands
await page.goto(BASE + '/pricing', { waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Landing page/ }).click();
const expanded = await page.locator('#pkg-landing-page').count();
if (expanded !== 1) issues.push('pricing row did not expand');
await page.getByRole('button', { name: 'Build your price with the job ticket' }).click();
const sharedEstimator = await page.locator('.option-card').count();
if (sharedEstimator > 0) issues.push('shared estimator showed options before service chosen');

// Brief builder draft persistence
await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
await page.fill('#name', 'Draft Tester');
await page.reload({ waitUntil: 'networkidle' });
const kept = await page.inputValue('#name');
if (kept !== 'Draft Tester') issues.push('brief draft not persisted');
// File type/size validation
await page.getByRole('button', { name: '3. Details' }).click();
await page.setInputFiles('#brief', { name: 'bad.exe', mimeType: 'application/octet-stream', buffer: Buffer.from('x') });
const fileError = await page.locator('.field-error').count();
if (fileError === 0) issues.push('file type validation missing');

// Work filters functional
await page.goto(BASE + '/work', { waitUntil: 'networkidle' });
await page.getByRole('button', { name: 'Web' }).click();
const spreads = await page.locator('article.spread').count();
if (spreads !== 1) issues.push(`work filter Web count: ${spreads}`);
await page.getByRole('button', { name: 'Logo' }).click();
const logoEmpty = await page.getByText('No logo project is published yet').count();
if (logoEmpty === 0) issues.push('logo empty state missing');

await browser.close();
console.log(issues.length ? issues.join('\n') : 'flow check: ok (menu, theme, estimator, pricing, brief draft, validation, work filters)');
