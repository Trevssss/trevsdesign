/** The visitor's brand, as it travels through the homepage film. */
export const INKS = [
  { name: 'Red', a: '#CF1B0F', b: '#FFE9DC' },
  { name: 'Green', a: '#0B5D3F', b: '#CDF5DC' },
  { name: 'Blue', a: '#1B36C9', b: '#FFD9E6' },
  { name: 'Black', a: '#16140F', b: '#86BEFF' },
] as const;

export function displayName(name: string): string {
  return name.trim() || 'Your Name Here';
}

export function siteAddress(name: string): string {
  return `${name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '') || 'yournamehere'}.com`;
}

export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const letters = words.length > 1 ? words.slice(0, 2).map((w) => Array.from(w)[0]) : Array.from(words[0] ?? 'T').slice(0, 1);
  return letters.join('').toUpperCase();
}
