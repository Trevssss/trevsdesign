import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.join(process.env.TEMP || '.', 'trevs-concepts');
fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.BASE || 'http://localhost:3000';

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});

const CSS_B = `
  .machine-home { background: #17140F; }
  .m-hero { position: relative; color: #F5F1E8; background: var(--machine-floor); min-height: 88vh; display: flex; flex-direction: column; justify-content: center; overflow: hidden; }
  .m-hero::before { content: ''; position: absolute; right: -80px; top: -60px; width: 560px; height: 560px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' fill='none' stroke='%23F5F1E8' stroke-width='1'%3E%3Ccircle cx='100' cy='100' r='92'/%3E%3Ccircle cx='100' cy='100' r='78'/%3E%3Ccircle cx='100' cy='100' r='58'/%3E%3Ccircle cx='100' cy='100' r='16'/%3E%3Cpath d='M100 22v40M100 138v40M22 100h40M138 100h40M45 45l28 28M155 45l-28 28M45 155l28-28M155 155l-28-28'/%3E%3C/svg%3E") center/contain no-repeat; opacity: 0.14; }
  .m-hero .eyebrow, .m-hero .m-sub, .m-hero .m-hint, .m-hero .m-field label { color: rgba(245,241,232,0.68); }
  .m-hero .m-field { border-color: rgba(245,241,232,0.24); }
  .m-hero .m-input { background: #231B33; color: #F5F1E8; border-color: rgba(245,241,232,0.3); }
  .m-hero .button--ghost { color: #F5F1E8; border-color: rgba(245,241,232,0.5); }
  .m-hero .button--primary { background: #C23A26; border-color: #C23A26; color: #fff; }
`;

const CSS_C = `
  @media (min-width: 900px) {
    .m-hero { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); column-gap: 48px; align-items: center; }
    .m-hero > * { grid-column: 1; }
    .m-hero-preview { grid-column: 2 !important; grid-row: 1 / span 6; }
  }
  .m-hero-preview { position: relative; display: flex; align-items: center; justify-content: center; min-height: 420px; }
  .m-poster { position: relative; width: min(340px, 80%); aspect-ratio: 4/5; background: #17140F; color: #F5F1E8; border-radius: 4px; padding: 26px; box-shadow: 0 34px 70px rgba(23,20,15,0.35), 0 0 0 1px rgba(245,241,232,0.14) inset; transform: rotate(2.4deg); overflow: hidden; display: flex; flex-direction: column; }
  .m-poster::before { content: ''; position: absolute; inset: 14px; border: 1px solid rgba(245,241,232,0.18); pointer-events: none; }
  .m-poster-top { display: flex; justify-content: space-between; align-items: center; font-size: 0.66rem; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(245,241,232,0.6); }
  .m-poster-gear { width: 30px; height: 30px; color: #C23A26; }
  .m-poster-mid { margin-top: auto; font-family: var(--font-display); font-weight: 750; font-size: clamp(2rem, 3.2vw, 3rem); line-height: 0.9; letter-spacing: -0.04em; overflow-wrap: anywhere; }
  .m-poster-mid em { font-style: normal; color: #E0553E; }
  .m-poster-foot { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 22px; padding-top: 14px; border-top: 1px solid rgba(245,241,232,0.24); font-size: 0.72rem; color: rgba(245,241,232,0.66); }
  .m-poster-cta { background: #C23A26; color: #fff; font-weight: 700; padding: 8px 14px; border-radius: 3px; font-size: 0.72rem; }
  .m-poster-back { position: absolute; left: 12%; top: 12%; width: min(340px, 80%); aspect-ratio: 4/5; background: #C23A26; border-radius: 4px; transform: rotate(-5deg); z-index: -1; opacity: 0.9; }
  .m-hero .m-hero-preview .gear-big { position: absolute; right: -20px; bottom: -30px; color: #C23A26; opacity: 0.55; }
`;

async function shoot(name, css, injectPreview) {
  for (const [w, h] of [[1440, 900], [360, 800]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    if (css) await page.addStyleTag({ content: css });
    if (injectPreview) {
      await page.evaluate(() => {
        const hero = document.querySelector('.m-hero');
        const input = document.querySelector('#m-name');
        const wrap = document.createElement('div');
        wrap.className = 'm-hero-preview';
        wrap.innerHTML = `<div class="m-poster-back"></div><div class="m-poster"><div class="m-poster-top"><span>Idea Machine / 01</span><span>Trevs Design</span></div><div class="m-poster-mid"><span data-name>Your Business</span><br><em>starts here.</em></div><div class="m-poster-foot"><span data-domain>yourbusiness.com</span><span class="m-poster-cta">Order now</span></div></div>`;
        hero.appendChild(wrap);
        const nm = wrap.querySelector('[data-name]');
        const dm = wrap.querySelector('[data-domain]');
        const sync = () => {
          const v = (input.value || '').trim() || 'Your Business';
          nm.textContent = v;
          dm.textContent = v.toLowerCase().replace(/[^a-z0-9]/g, '') + '.com';
        };
        input.addEventListener('input', sync);
        input.value = 'Ola Foods';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
    }
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT, `${name}-${w}.png`) });
    await ctx.close();
  }
}

await shoot('A-editorial', '', false);
await shoot('B-dark-machine', CSS_B, false);
await shoot('C-split-poster', CSS_C, true);
await browser.close();
console.log('concepts saved to ' + OUT);
