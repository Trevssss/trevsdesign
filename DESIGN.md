# DESIGN.md — Trevs Design: the press proof

Source of truth for the Trevs Design rebuild. Read this before touching interface code or motion.

## What this is
A printer checks a proof before anything goes out: crop marks, colour bars, registration targets and handwritten corrections. The whole site is Trevor's proof table. It proves one studio does both jobs: posters and websites as one system. Business name: **Trevs Design**.

## Tokens
| Token | Value | Use |
|---|---|---|
| `--paper` | `#F5F1E8` | Default background, light proof table |
| `--ink` | `#17140F` | Default text, dark table background |
| `--press-red` | `#D9321F` | Actions, primary buttons, stamps |
| `--proof-blue` | `#1F4FD1` | Guides, notes, registration marks, links on paper |

Dark mode (“the light table”): ink background, paper type, artwork glowing softly from behind. Keep the existing theme toggle (`trevs-theme`). Crop marks and registration targets hold the design in both modes.

**Type:** Big Shoulders Display for headlines, Source Sans 3 for reading/forms. Test `₦` in both and set a system fallback (`'Segoe UI Symbol', 'Noto Sans Naira', sans-serif`). Sentence case where it reads better, short plain sentences.

**Motif:** the crop mark (`┼` drawn as thin SVG lines at corners) — frames artwork, shows keyboard focus, marks the selected package, draws itself on page changes.

**Shape:** square trim edges, visible margins, off-centre layouts, colour bar strips, registration targets. Keep the TD mark. No purple gradients, blobs, glass panels, emoji icons, or rows of identical cards.

## Home storyboard (scroll scenes)
1. **The sheet** — blank sheet; crop marks draw in; headline prints in two colour passes that slide into register. Buttons and headline are present in static HTML for no-JS and reduced motion.
2. **The pull** — five real portfolio pieces pinned like proofs; horizontal camera movement across them on desktop; stacked shorter gallery on phones; tapping lifts a proof.
3. **Separation (centrepiece)** — one real poster separates into depth layers (`grid`, `colour`, `type`, `image`) using the real image plus drawn SVG/DOM guide layers, then rearranges into a working website layout. No invented designer source layers; no fake client claims.
4. **Three services** — wireframe fills into a page (Web), logo built from construction lines (Brand), flier folds out into social sizes (Campaign). Website care shown consistently alongside them using only existing facts.
5. **Trevor** — two columns, designer and developer, joined by one registration target. “You work with the person doing the work.” “I” only in Trevor's own section.
6. **Process** — print run along a ruler: Discover, Define, Design, Deliver. Each stage stamps the sheet.
7. **Estimate** — the proof becomes a job ticket that fills in line by line as the visitor chooses (shared estimator, same rules and four options as pricing).
8. **Sign-off** — large “Approved to print” box with the button to start a project.

Every pinned scene has a clear exit. Native scrolling is never hijacked. Animate `transform` and `opacity` only; 60 fps target on mid-range Android. Phones get stacked, shorter, lighter scenes; reduced motion shows finished stills; no-JS reads and converts.

## Voice
Plain words, short sentences. Use “we” for the studio; “I” only in Trevor's own section. New starting copy:
- Hero: “Posters that stop people. Websites that get them to act.” / “We design brands, campaigns and websites for businesses in Nigeria and abroad. Trevor leads every project.” / Buttons: “Get a free quote”, “See the work”
- Studio: “You work with the person doing the work.”
- Services: “Pick one job, or build the brand and website together.”
- Work: “Each piece started with something people needed to notice.”
- Process: “You always know what happens next.”
- Estimate: “Price your project before we talk.”
- Contact: “Tell us what needs to change.”

## Rules that cannot be broken
Never change, add or remove any business fact: ₦85,000 website minimum, ₦15,000 30-minute call, 50% to begin, one-working-day reply, WhatsApp 0814 443 8584, `orjiuchechitrevor@gmail.com`, prices, exclusions, process times, terms, FAQ answers, contacts, portfolio/concept labels, form fields, SplitForms key, or .html redirects. No invented clients, testimonials, results, awards, years of experience, project counts or source layers.
