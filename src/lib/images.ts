export type ImageSize = { width: number; height: number };

export const PORTFOLIO_IMAGES: Record<string, ImageSize> = {
  'misunderstood-editorial': { width: 1400, height: 1980 },
  'born-to-stand-out': { width: 1400, height: 1980 },
  'why-nigeria': { width: 1400, height: 1980 },
  'shindys-skincare': { width: 1400, height: 788 },
  'quant-interface': { width: 1376, height: 768 },
} as const;

export function portfolioSrc(slug: string): string {
  return `/portfolio-assets/${slug}.webp`;
}

export function portfolioAlt(slug: string): string {
  const alts: Record<string, string> = {
    'misunderstood-editorial': 'Editorial streetwear fashion poster in beige and brown',
    'born-to-stand-out': 'Red and white bold fashion collection poster',
    'why-nigeria': 'Black and white Why Nigeria poster',
    'shindys-skincare': 'Skincare promotion with pink products and flowers',
    'quant-interface': 'Dark Quant Interface dashboard',
  };
  return alts[slug] ?? slug;
}

/** Motif SVGs drawn in code as strings — no stock icons, no emoji. */
export const CROP_MARK = `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path stroke="currentColor" stroke-width="2" d="M2 30 h6 v-6 M26 2 h6 v6 M2 2 h6 v6 M26 26 h6 v-6" /></svg>`;

export const REGISTRATION_TARGET = `<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="18" stroke="currentColor" stroke-width="2" /><circle cx="20" cy="20" r="6" stroke="currentColor" stroke-width="1.5" /><path stroke="currentColor" stroke-width="1.5" d="M20 2 v4 M20 34 v4 M2 20 h4 M34 20 h4" /><line x1="6" y1="6" x2="12" y2="12" stroke="currentColor" stroke-width="1.5" /><line x1="28" y1="6" x2="22" y2="12" stroke="currentColor" stroke-width="1.5" /><line x1="6" y1="28" x2="12" y2="22" stroke="currentColor" stroke-width="1.5" /><line x1="28" y1="28" x2="22" y2="22" stroke="currentColor" stroke-width="1.5" /></svg>`;

export const COLOR_BAR = `<svg width="160" height="12" viewBox="0 0 160 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="40" height="12" fill="#0091C7" /><rect x="40" y="0" width="40" height="12" fill="#D6006C" /><rect x="80" y="0" width="40" height="12" fill="#FFD400" /><rect x="120" y="0" width="40" height="12" fill="#000000" /></svg>`;

export const COLOR_BAR_SWATCHES = ['#0091C7', '#D6006C', '#FFD400', '#000000'] as const;
