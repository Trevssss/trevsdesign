/**
 * Money helpers. All amounts are stored and calculated in whole Naira/kobo
 * integers. Public display always formats Naira with a thousands separator.
 *
 * USD is only shown when an admin-set rate exists (NEXT_PUBLIC_USD_RATE or
 * the settings table). The rate is Naira per USD, set by Trevor.
 */

export function naira(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  return `₦${rounded.toLocaleString('en-NG')}`;
}

export function nairaRange(min: number, max: number): string {
  return `₦${Math.round(min).toLocaleString('en-NG')}–₦${Math.round(max).toLocaleString('en-NG')}`;
}

export function formatPriceMinOnly(priceMin: number, prefix?: 'From' | null): string {
  const base = naira(priceMin);
  return prefix ? `${prefix} ${base}` : base;
}

export function formatPriceRange(
  priceMin: number,
  priceMax: number | null,
  prefix?: 'From' | null,
  suffix?: string | null
): string {
  const min = prefix ? `${prefix} ${naira(priceMin)}` : naira(priceMin);
  if (priceMax === null || priceMax === priceMin) return min + (suffix ? ` ${suffix}` : '');
  return `${min}–${naira(priceMax)}${suffix ? ` ${suffix}` : ''}`;
}

/**
 * Format package price exactly as it should appear in package tables and
 * builder cards. Mirrors the old site.js formatting plus Naira.
 */
export function packagePriceText(def: {
  priceMin: number;
  priceMax: number | null;
  prefix: 'From' | null;
  suffix: string | null;
}): string {
  return formatPriceRange(def.priceMin, def.priceMax, def.prefix, def.suffix);
}

export function usdDisplay(
  nairaAmount: number,
  rateNairaPerUsd: number | null
): { naira: string; usd?: string } | null {
  if (!rateNairaPerUsd || rateNairaPerUsd <= 0) {
    return null;
  }
  const usd = nairaAmount / rateNairaPerUsd;
  return { naira: naira(nairaAmount), usd: `$${Math.round(usd).toLocaleString('en-US')}` };
}

export function toKobo(nairaAmount: number): number {
  return Math.round(nairaAmount * 100);
}

export function toNaira(kobo: number): number {
  return kobo / 100;
}
