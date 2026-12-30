export type ProjectCategory = "web" | "flier" | "branding" | "logo";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  /** Prompt-side discipline label, e.g. "Editorial poster". */
  type: string;
  /** Old repo badge, e.g. "Flier / Editorial". */
  legacyType: string;
  concept: boolean;
  sheetLabel: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  summary: string;
  cardDescription: string;
  problem: string;
  response: string;
  brief: string;
  inspiration: string;
  output: string;
  contactService: "website" | "branding" | "graphics";
  order: number;
};

/**
 * Five portfolio pieces. Alt text is the exact text from the rebuild brief.
 * Images are the repository's own portfolio-assets WebP files — no stock.
 * Studio concept work is labelled and is not a client-result claim.
 */
export const PROJECTS: Project[] = [
  {
    slug: "misunderstood-editorial",
    title: "Misunderstood Editorial",
    category: "flier",
    categoryLabel: "Flier / Editorial",
    type: "Editorial poster",
    legacyType: "Flier / Editorial",
    concept: true,
    sheetLabel: "Studio concept",
    image: "/portfolio-assets/misunderstood-editorial.webp",
    alt: "Editorial streetwear fashion poster in beige and brown",
    width: 1400,
    height: 1980,
    summary:
      "A streetwear poster built on oversized type, strong hierarchy and a restrained palette.",
    cardDescription:
      "A bold streetwear poster built around oversized typography, strong hierarchy and a restrained editorial palette.",
    problem: "Create authority without losing cultural energy.",
    response: "Editorial scale, controlled neutrals, one focal point.",
    brief:
      "An editorial fashion poster that treats the garment as a cultural statement rather than a simple product.",
    inspiration:
      "The composition draws from independent fashion magazines, oversized streetwear labels and the tension between restraint and rebellion.",
    output:
      "A strong poster system built around expressive type, warm neutrals, an editorial grid and print-ready hierarchy.",
    contactService: "graphics",
    order: 1,
  },
  {
    slug: "born-to-stand-out",
    title: "Born to Stand Out",
    category: "flier",
    categoryLabel: "Flier / Campaign",
    type: "Fashion campaign",
    legacyType: "Flier / Campaign",
    concept: true,
    sheetLabel: "Studio concept",
    image: "/portfolio-assets/born-to-stand-out.webp",
    alt: "Red and white bold fashion collection poster",
    width: 1400,
    height: 1980,
    summary: "Scale, contrast and direct messaging.",
    cardDescription:
      "A high-impact fashion campaign poster using scale, contrast and direct messaging to hold attention.",
    problem: "Stay readable in a crowded feed.",
    response: "Saturated colour, compressed type, immediate hierarchy.",
    brief:
      "A fashion campaign poster designed for rapid recognition in crowded social feeds and physical spaces.",
    inspiration:
      "The direction combines fashion editorial energy with bold retail advertising: saturated red, compressed type and a tightly controlled image crop.",
    output:
      "A campaign-ready poster with print and social variations, a strong headline hierarchy and a memorable colour signature.",
    contactService: "graphics",
    order: 2,
  },
  {
    slug: "why-nigeria",
    title: "Why Nigeria?",
    category: "flier",
    categoryLabel: "Flier / Social commentary",
    type: "Social commentary",
    legacyType: "Flier / Fashion",
    concept: true,
    sheetLabel: "Studio concept",
    image: "/portfolio-assets/why-nigeria.webp",
    alt: "Black and white Why Nigeria poster",
    width: 1400,
    height: 1980,
    summary:
      "A monochrome poster that turns a direct question into a visual argument.",
    cardDescription:
      "A monochrome poster that uses typographic scale and social commentary to create immediate impact.",
    problem: "Make a point without noise.",
    response: "Protest-poster energy, negative space, type scale.",
    brief:
      "A monochrome campaign that uses a direct question to make the audience stop, read and reconsider the story behind the collection.",
    inspiration:
      "The piece borrows from protest posters and editorial typography, using scale and negative space to make the message feel urgent without becoming noisy.",
    output:
      "A monochrome poster direction with a bold headline system, strong portrait treatment and adaptable social crops.",
    contactService: "graphics",
    order: 3,
  },
  {
    slug: "quant-interface",
    title: "Quant Interface",
    category: "web",
    categoryLabel: "Web / Dashboard",
    type: "Web dashboard",
    legacyType: "Web / Dashboard",
    concept: true,
    sheetLabel: "Studio concept",
    image: "/portfolio-assets/quant-interface.webp",
    alt: "Dark Quant Interface dashboard",
    width: 1376,
    height: 768,
    summary: "A dark, data-led web dashboard concept.",
    cardDescription:
      "A data-led interface that makes dense information feel ordered, usable and credible.",
    problem: "Keep depth without overwhelming the viewer.",
    response: "Compact hierarchy, high contrast, clear grouping.",
    brief:
      "A data-led interface designed to make complex financial information feel ordered, readable and immediately useful.",
    inspiration:
      "The visual direction takes cues from trading terminals, but removes their visual noise. The result is a calmer, more confident experience for a growing audience.",
    output:
      "Responsive dashboard direction, clear information hierarchy, compact cards and a high-contrast monitoring system.",
    contactService: "website",
    order: 4,
  },
  {
    slug: "shindys-skincare",
    title: "Shindy’s Skincare",
    category: "branding",
    categoryLabel: "Branding / Social",
    type: "Branding and social",
    legacyType: "Branding / Social",
    concept: false,
    sheetLabel: "Graphic work",
    image: "/portfolio-assets/shindys-skincare.webp",
    alt: "Skincare promotion with pink products and flowers",
    width: 1400,
    height: 788,
    summary:
      "A calm pink palette and product-focused composition that is easy to scan.",
    cardDescription:
      "A soft, product-led skincare promotion with warm colour, clear messaging and a polished social composition.",
    problem:
      "Make the product feel approachable, polished and easy to understand at a glance.",
    response:
      "A calm pink palette and a product-focused composition that is easy to scan.",
    brief:
      "A warm skincare promotion designed to make the product feel approachable, polished and easy to understand at a glance.",
    inspiration:
      "Soft colour, close-up product imagery and gentle typography create a beauty-led mood while keeping the offer and brand name clear.",
    output:
      "A social-first promotional design with a clear product hierarchy, warm palette and an inviting call to action.",
    contactService: "branding",
    order: 5,
  },
];

export const WORK_FILTERS: { value: "all" | ProjectCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "logo", label: "Logo" },
  { value: "flier", label: "Flier" },
  { value: "branding", label: "Branding" },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): { previous: Project; next: Project } {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  const previous = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return { previous, next };
}
