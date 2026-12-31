import { chromium } from '@playwright/test';

const BASE = process.env.BASE || 'http://localhost:3000';
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const issues = [];
page.on('pageerror', (e) => issues.push('pageerror: ' + e.message));

// Menu opens, lists every section and closes with Escape
await page.goto(BASE, { waitUntil: 'load' });
await page.getByRole('button', { name: 'Menu' }).click();
const menuLinks = await page.locator('.full-menu-link').count();
if (menuLinks !== 8) issues.push(`menu links: ${menuLinks}`);
await page.keyboard.press('Escape');
if (await page.locator('.full-menu').count()) issues.push('menu did not close');

// Dark mode toggle
await page.getByRole('button', { name: 'Switch to dark pages' }).click();
const dark = await page.evaluate(() => document.documentElement.dataset.theme);
if (dark !== 'dark') issues.push('dark toggle failed');
await page.getByRole('button', { name: 'Switch to light pages' }).click();

// Estimator flow on home: extras raise the total, brief suggests extras, three options
await page.locator('#estimate').scrollIntoViewIfNeeded();
await page.getByRole('button', { name: 'Website development' }).first().click();
const est = page.locator('#estimate');
const total = async () => Number((await est.locator('.ticket-total .price').innerText()).replace(/\D/g, ''));
await est.getByRole('button', { name: 'Next' }).click();
if (await total() !== 180000) issues.push('landing page start ' + await total());
await est.getByRole('radio', { name: /Business website/ }).check();
await est.getByLabel('Number of pages').selectOption('10');
if (await total() !== 610000) issues.push('page count ignored ' + await total());
await est.getByLabel('Design finish').selectOption('custom');
await est.getByLabel('Timeline').selectOption('rush');
await est.getByRole('button', { name: 'Next' }).click();
await est.getByRole('checkbox', { name: /Booking/ }).check();
await est.getByRole('button', { name: 'Next' }).click();
await est.getByLabel('Project brief').fill('It also needs a newsletter');
await est.getByRole('checkbox', { name: /Newsletter/ }).check();
if (await total() !== 1192000) issues.push('estimate total ' + await total());
await page.getByRole('button', { name: 'See estimate' }).first().click();
const optionCount = await page.locator('#estimate .option-card').count();
if (optionCount !== 3) issues.push(`estimator options: ${optionCount}`);
const ticketPrice = await page.locator('#estimate .ticket-total .price').innerText();
if (!ticketPrice.includes('₦')) issues.push('estimator price missing naira');

// Pricing ruled row expands
await page.goto(BASE + '/pricing', { waitUntil: 'load' });
await page.getByRole('button', { name: /Landing page/ }).click();
const expanded = await page.locator('#pkg-landing-page').count();
if (expanded !== 1) issues.push('pricing row did not expand');
await page.getByRole('button', { name: 'Build your price with the job ticket' }).click();
const sharedEstimator = await page.locator('.option-card').count();
if (sharedEstimator > 0) issues.push('shared estimator showed options before service chosen');

// Brief builder draft persistence
await page.goto(BASE + '/contact', { waitUntil: 'load' });
await page.waitForTimeout(800);
await page.fill('#name', 'Draft Tester');
await page.reload({ waitUntil: 'load' });
await page.waitForFunction(() => document.querySelector('#name')?.value, null, { timeout: 5000 }).catch(() => {});
const kept = await page.inputValue('#name');
if (kept !== 'Draft Tester') issues.push('brief draft not persisted');
// File type/size validation
await page.fill('#email', 'draft@example.com');
await page.fill('#whatsapp', '+2340000000000');
await page.getByRole('button', { name: 'Next' }).click();
await page.selectOption('#service', 'Website design');
await page.selectOption('#budget', { index: 2 });
await page.getByRole('button', { name: 'Next' }).click();
await page.setInputFiles('#brief', { name: 'bad.exe', mimeType: 'application/octet-stream', buffer: Buffer.from('x') });
const fileError = await page.locator('.field-error').count();
if (fileError === 0) issues.push('file type validation missing');

// The enquiry must carry every answer. The request is intercepted, nothing is sent.
let body = '';
await page.route('**/splitforms.com/**', async (route) => {
  body = route.request().postData() ?? '';
  await route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"success":true}' });
});
await page.fill('#message', 'A shop website for testing');
await page.getByRole('button', { name: 'Next' }).click();
await page.check('input[name=consent]');
await page.getByRole('button', { name: /Send project details/ }).click();
await page.getByText('Your enquiry was sent').waitFor({ timeout: 5000 }).catch(() => issues.push('no success message'));
for (const part of ['Draft Tester', 'draft@example.com', '+2340000000000', 'Website design', 'A shop website for testing']) {
  if (!body.includes(part)) issues.push('enquiry lost: ' + part);
}

// Work filters functional
await page.goto(BASE + '/work', { waitUntil: 'load' });
await page.getByRole('button', { name: 'Web', exact: true }).click();
const spreads = await page.locator('article.spread').count();
if (spreads !== 1) issues.push(`work filter Web count: ${spreads}`);
await page.getByRole('button', { name: 'Logo' }).click();
const logoEmpty = await page.getByText('No logo project is published yet').count();
if (logoEmpty === 0) issues.push('logo empty state missing');

await browser.close();
console.log(issues.length ? issues.join('\n') : 'flow check: ok (menu, theme, estimator, pricing, brief draft, validation, work filters)');
