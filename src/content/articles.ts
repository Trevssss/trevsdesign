import { startPrice } from './packages';

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  oldTeaser: string;
  oldCta: string;
  oldCtaHref: string;
  status: "published" | "draft";
  blocks: ArticleBlock[];
};

/**
 * Three studio notes written from the brief for Trevor to approve.
 * No statistics, studies or client claims are invented.
 * Admin can change status/title/excerpt in Supabase (table: articles).
 */
export const ARTICLES: Article[] = [
  {
    slug: "logo-design-in-nigeria-what-should-a-fair-quote-include",
    title: "Logo design in Nigeria: what should a fair quote include?",
    category: "Branding",
    excerpt:
      "Look beyond the final mark. Confirm concepts, revision rounds, file formats, usage rights and the work required to make the identity useful.",
    oldTeaser:
      "Look beyond the final mark. Confirm concepts, revision rounds, file formats, usage rights and the work required to make the identity useful.",
    oldCta: "Ask about a logo →",
    oldCtaHref: "/contact?service=branding",
    status: "published",
    blocks: [
      {
        type: "p",
        text: "A logo quote can look simple: one number for one mark. The trouble appears later, when you ask for a version without the tagline, a file for the printer, or a colour that works on a dark background. A fair quote makes those expectations visible before work begins.",
      },
      { type: "h2", text: "1. What exactly is being designed?" },
      {
        type: "p",
        text: "“A logo” can mean a single wordmark or a small system: a primary mark, a compact version for social profiles, a monochrome version and the rules for using them together. Ask how many concepts are included and what each concept contains. At Trevs Design, the Starter logo package lists two concepts and two revision rounds, while Brand identity lists three concepts, colour, typography, a mini guide and a social kit. The point is not that every project needs the largest scope. It is that the quote should name what you receive.",
      },
      { type: "h2", text: "2. How many revision rounds are included?" },
      {
        type: "p",
        text: "A revision round is a chance to refine the direction you have approved. It is not a fresh start. Ask what counts as a round, how feedback should be sent and what happens if you want a new concept after seeing the first one. Clear quotes usually include a set number of rounds and state that new concepts or added deliverables are quoted separately. That protects both sides from an open-ended loop.",
      },
      { type: "h2", text: "3. Which files will you actually receive?" },
      {
        type: "p",
        text: "You need files that work in the places you will use the logo: a vector file for print and signage, PNG files for social media and documents, and versions that hold up in one colour. Ask whether the final files are exported after full payment and whether you get a short usage guide. A folder of unlabelled exports is not a handover.",
      },
      { type: "h2", text: "4. What usage rights come with the work?" },
      {
        type: "p",
        text: "Confirm that the agreed final files transfer to you after full payment and that you can use them for the stated purpose. Ask what happens to unused concepts. A studio normally keeps ownership of directions it presented but did not develop. It may also show completed work in its portfolio unless you agree otherwise, so if privacy matters, say so before the project starts.",
      },
      { type: "h2", text: "5. Will the identity be usable, not just attractive?" },
      {
        type: "p",
        text: "A fair quote should cover usability: how the mark reads at small sizes, how it behaves on a busy photograph and how colour and typography help your team apply it consistently. Ask to see how the logo will be used in real contexts. A strong mark should make the business easier to recognise and easier to remember.",
      },
      { type: "h2", text: "Questions worth sending before you pay" },
      {
        type: "ul",
        items: [
          "How many concepts and revision rounds are included?",
          "Which file formats and versions will be delivered?",
          "Who owns the unused concepts?",
          "What usage rights transfer after full payment?",
          "Are guidelines, stationery or social kits included or extra?",
        ],
      },
      {
        type: "p",
        text: "The cheapest quote is rarely the one with the lowest number. A fair quote is specific enough for you to compare it with another, and clear enough that the finished identity can be used confidently.",
      },
    ],
  },
  {
    slug: "website-design-price-in-nigeria-five-questions-to-ask-first",
    title: "Website design price in Nigeria: five questions to ask first",
    category: "Web",
    excerpt:
      "A useful quote starts with the business goal, page scope, content responsibility, integrations and ongoing care—not a single generic number.",
    oldTeaser:
      "A useful quote starts with the business goal, page scope, content responsibility, integrations and ongoing care—not a single generic number.",
    oldCta: "See pricing →",
    oldCtaHref: "/pricing",
    status: "published",
    blocks: [
      {
        type: "p",
        text: "When a website price looks like a single round number, it is usually answering a different question from the one you asked. Before you compare quotes, compare the questions each quotation is built on. Ask the following five first, and ask that the answers be put in writing.",
      },
      { type: "h2", text: "1. What business goal is this website serving?" },
      {
        type: "p",
        text: "A site can collect enquiries, sell products, book appointments or give a new company credibility. Each goal changes the structure. A brochure site that introduces a new brand needs different pages from a site that must convert a cold visitor into a paying customer. Ask how the scope connects to the goal you have named. If the answer is only “we will design your website”, you do not yet know what you are buying.",
      },
      { type: "h2", text: "2. How many pages are included?" },
      {
        type: "p",
        text: `Count pages carefully, then check what the quote includes. A one-page landing site, a six-page business site and a custom web application sit at very different levels. Ask whether extra pages can be added later, which pages would need to be added, and what a pack of revisions does within each page. At Trevs Design, the Landing page package starts at ${startPrice('landing-page')} for one focused page; the Business website package starts at ${startPrice('business-website')} for up to six pages.`,
      },
      { type: "h2", text: "3. Who is responsible for the content?" },
      {
        type: "p",
        text: "Most delays on a website project come from content, not code. Ask whether the quote includes copywriting, or whether you supply the text and the studio structures and edits it. Ask who finds the images, who writes the page title and description, and what happens if your content is late. Copywriting is usually an add-on. If you supply the words, confirm what editing is included and whether the final copy is legally reviewed. It normally is not.",
      },
      { type: "h2", text: "4. Which integrations and platform fees are included?" },
      {
        type: "p",
        text: "A contact form, a booking calendar, an online payment, a newsletter signup, a dashboard or an account login each add complexity. Ask which of these are inside the price. Ask separately about platform fees, payment charges and hosting. A studio may be able to build the site, while the payment provider bills you directly for every transaction. Those costs should be named in the proposal, not discovered later.",
      },
      { type: "h2", text: "5. What does ongoing care cost, and what does it cover?" },
      {
        type: "p",
        text: `A website needs updates, backups and monitoring after launch. Ask whether care is optional or required, what it covers and what is billed separately. At Trevs Design, Care is ${startPrice('care')} per month for minor updates and backups, while Growth care is ${startPrice('growth-care')} per month and adds SEO fixes, reports and priority support. Domain and hosting are bought in your name and billed at cost. Also ask what the launch handover includes: a handover checklist, basic SEO structure and guidance for your team make the site easier to run.`,
      },
      { type: "h2", text: "Put the answers in the proposal" },
      {
        type: "p",
        text: "A useful quote describes the deliverable, the timeline, the payment terms and the exclusions. At Trevs Design, the standard terms are 50% to begin and 50% before launch or final files. When every supplier names their assumptions in the same way, you can compare them honestly and choose the smallest scope that truly solves your business problem.",
      },
    ],
  },
  {
    slug: "how-to-make-one-campaign-work-across-print-and-social",
    title: "How to make one campaign work across print and social",
    category: "Campaigns",
    excerpt:
      "Define one message, create a flexible visual system and plan the required sizes before the first design begins.",
    oldTeaser:
      "Define one message, create a flexible visual system and plan the required sizes before the first design begins.",
    oldCta: "Explore campaign design →",
    oldCtaHref: "/services/campaign",
    status: "published",
    blocks: [
      {
        type: "p",
        text: "A campaign usually begins with one good poster. Then someone asks for a square version for Instagram, a story version, a banner for the website and a small print advert. If the design was created as a single poster, each new format becomes a small rescue operation. The fix is not more files. It is deciding the system before the artwork begins.",
      },
      { type: "h2", text: "Start with one message" },
      {
        type: "p",
        text: "Before sizes or colours, write down the single thing you want someone to remember. A launch, an event or a new offer should have one dominant idea and one clear next step. If the poster tries to say everything, every format will be crowded. A good test is whether the core message still works when the artwork is reduced to a thumbnail. If the answer is no, the message needs editing, not embellishment.",
      },
      { type: "h2", text: "Build a system, not a single image" },
      {
        type: "p",
        text: "A campaign system is a small set of decisions that can be rearranged. It includes a headline style, a supporting text style, a palette, a way of cropping imagery and a consistent use of the logo. Within those rules, each format can have its own composition. A vertical poster might lead with the headline and let the image sit low; a square post might crop tightly and bring the date forward. The pieces feel related because they share ingredients, not because they are identical copies.",
      },
      { type: "p", text: "At Trevs Design, campaign work is built through message, system and output: lead with one idea, repeat it with purpose, then prepare files for use. That order keeps the brand coherent while leaving room for each channel." },
      { type: "h2", text: "Plan the sizes before the first design" },
      {
        type: "p",
        text: "List every place the campaign will appear and note its shape and size. Print, a landscape banner, a square feed post and a vertical story all ask different questions of a layout. When sizes are known at the start, the designer can plan crops and text contrast for each one. When they arrive later, the studio has to rebuild the layout and your budget covers extra work.",
      },
      { type: "h2", text: "Agree what each format must do" },
      {
        type: "p",
        text: "Not every piece has to do the same job. A poster might stop attention at a distance. A social post might explain the offer in the caption. A landing page might carry the booking form. Decide the job of each format and make sure the call to action is clear for the place it appears. For example, a phone number might work on a flyer but a short link or QR code is easier on a poster seen from across a room.",
      },
      { type: "h2", text: "Keep the handover practical" },
      {
        type: "p",
        text: "Ask for organised exports, sensible file names and a short note on which file goes where. If your team needs to make simple updates, ask for editable templates or a short guide. A campaign pack of five to ten assets takes planning, and the planning is what makes the work reusable after launch day.",
      },
      {
        type: "p",
        text: "One message, a flexible system and a clear size list turn a set of formats into one campaign. That is a more useful brief than “make it go viral”, and it gives the designer something they can actually design against.",
      },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
