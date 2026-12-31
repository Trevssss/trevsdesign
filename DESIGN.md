# DESIGN.md - Trevs Design: the Idea Machine

Source of truth for the Trevs Design rebuild. Read this before touching interface code or motion.

## What this is
Trevs Design is a machine you feed an idea into, and a working brand comes out. The visitor operates it. The site proves one studio does both jobs: graphic design and web development, led by Trevor Orji. Business name: **Trevs Design**.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--ink` / `--charcoal` | `#17140F` | Default text, machine body, dark background |
| `--paper` / `--cream` | `#F5F1E8` | Default background, paper cards |
| `--press-red` | `#C23A26` | Actions, primary buttons, one key moment per screen |
| `--plum` | `#231B33` | Gradients only (machine floor) |
| `--muted` | `#554E43` | Secondary text on cream |
| `--rule` | `rgba(23,20,15,0.22)` | Hairlines, outlines |

Dark theme (`data-theme="dark"`, stored in `trevs-theme`): charcoal background, cream type, red `#E0553E` for contrast, surfaces `#1E1A14` / `#25201A`. Charcoal and cream cover most of every screen. Red is reserved for actions and a single key moment. Plum appears only inside the machine-floor gradient: charcoal → plum → dark red.

**Gradients:** one quiet blend only, on the machine floor. Headlines, buttons and cards are solid colours. No neon, blobs, glass panels, emoji icons or rows of identical cards.

## Type
- **Bricolage Grotesque** (variable, self-hosted in `/public/fonts`) for headlines and reading. Headlines are very large, medium-bold and tight (`-0.03em`). Body is regular.
- Naira fallback: `'Segoe UI', 'Noto Sans Naira', 'Arial Unicode MS', sans-serif` via `--font-naira`. The `₦` glyph is checked in both themes.
- Eyebrows: small uppercase, letter-spaced, muted ink. No uppercase body.

## Grid and scales
- 12-column grid (`.gallery-grid`), container `min(1240px, 100% - 3rem)`.
- Spacing: 4, 8, 16, 24, 40, 64, 104 px (`--space-1..7`).
- Type: xs .8125rem, sm .9375rem, base clamp(1–1.125rem), lg clamp(1.25–1.6rem), xl clamp(1.75–2.75rem), 2xl clamp(2.5–5rem), display clamp(3–6.75rem).
- Radius: 4px on controls; square trim elsewhere.
- The site opens at 85% zoom (`--page-zoom: 0.85`) with the pinned scene compensated (`--page-zoom-compensate`).

## Motion
Three easing curves only:
- `--ease-out`: `cubic-bezier(0.16, 1, 0.3, 1)` (arrive, settle)
- `--ease-in-out`: `cubic-bezier(0.65, 0, 0.35, 1)` (travel, morph)
- `--ease-weight`: `cubic-bezier(0.34, 1.2, 0.64, 1)` (weighted stop)

Three durations only: `--dur-fast: 160ms`, `--dur-mid: 420ms`, `--dur-slow: 900ms`.

Rules: animate `transform` and `opacity` only; never hijack scrolling; every pinned scene has a clear exit; mobile scenes are stacked, shorter and lighter; `prefers-reduced-motion` shows finished stills; the page reads and converts without JavaScript animation.

## Signature motif: the gear
A thin, faint gear turns with the scroll, loads pages and marks the current step. Two gears always turn in opposite directions. One custom SVG set (gears, belt, press, rollers, dial, type blocks, tray, lever) with the same line weight.

## Home storyboard (10 scenes)
1. **Load the machine** - "Feed us an idea. Get a brand that moves." + business-name field + "Get a free quote" / "See the work".
2. **Rough idea** - a pencil sketch drops onto the conveyor belt; scroll drives the belt and gears, forwards and backwards.
3. **Shape** - the stamping press snaps the sketch into a grid.
4. **Colour** - ink rollers sweep across; the visitor turns a dial through three palettes built only from charcoal, cream and red.
5. **Voice** - type blocks fall into place and lock; the visitor's business name lands last.
6. **Launch** - the poster unfolds into a phone screen, then a browser window with a working "Order now" button.
7. **Output tray** - the five real portfolio pieces slide out; visitors drag, flip and open them.
8. **Control panel** - the shared estimator as physical switches and a lever; the lever prints the price ticket using the existing pricing rules.
9. **Trevor, the operator** - designer and developer, two sides of one gear. "You work with the person doing the work."
10. **Start button** - one large button opens the brief with the business name already filled in.

Every mechanic also works by tap and keyboard. Sound is off (no sound is played). Other pages reuse the gear and belt quietly.

## Voice
Plain words, short sentences. "We" for the studio; "I" only in Trevor's own section.
- Hero: "Feed us an idea. Get a brand that moves." / "We design brands, campaigns and websites for businesses in Nigeria and abroad. Trevor leads every project." / "Get a free quote", "See the work"
- Studio: "You work with the person doing the work."
- Services: "Pick one job, or build the brand and website together."
- Work: "Each piece started with something people needed to notice."
- Process: "You always know what happens next."
- Estimate: "Price your project before we talk."
- Contact: "Tell us what needs to change."

## Rules that cannot be broken
Never change, add or remove any business fact: ₦85,000 website minimum, ₦15,000 30-minute call, 50% to begin, one-working-day reply, WhatsApp 0814 443 8584, `orjiuchechitrevor@gmail.com`, prices, exclusions, process times, terms, FAQ answers, contacts, portfolio/concept labels, form fields, SplitForms key, or `.html` redirects. No invented clients, testimonials, results, awards, years of experience, project counts, stock people, AI portraits or source layers.

## Opening screen: three concepts compared
Three comps were built and screenshotted at 1440 and 360 (`scripts/opening-concepts.mjs`, output in `%TEMP%\trevs-concepts`):
- **A - Editorial only:** huge cream headline, field below. Clear, but the visitor cannot see the machine until they scroll.
- **B - Dark machine floor:** full-bleed charcoal/plum hero with a giant gear. Dramatic, but it spends the dark card before the machine run and hides the personalisation.
- **C - Split with a live poster (chosen):** type on the left, a charcoal poster on the right that takes the typed business name and domain live. It shows the promise in the first second, keeps cream dominant, and the field now has a visible consequence. Built in `src/components/home/MachineHome.tsx` + `.m-hero-preview` in `styles.css`.

## Performance notes
- Bricolage Grotesque is preloaded; the naira glyph is served from the latin file so the latin-ext file is not fetched for `₦`.
- The machine scroll listener starts only when the run approaches the viewport.
- The control panel (estimator) is mounted only when the visitor nears it.
- Offscreen `.section` / `.m-section` blocks use `content-visibility: auto`.
- No filter-based grain overlay on the machine floor.

## Decisions log
- **Payments:** bank transfer + booking flow only. Paystack stays out (owner declined it earlier). No dormant Paystack code.
- **Estimator:** shared rules and four options unchanged. Bundle base stays ₦110,000; the hidden builder-only bundle stays unlisted.
- **Single flier:** public range ₦10,000-₦20,000, estimator base ₦10,000 (current public truth).
- **Website care:** only existing facts are published (Care ₦25,000/month; Growth care ₦50,000/month; domain and hosting excluded). No invented SLA.
- **Founder photo / hi-res artwork:** not supplied yet. No stock people or AI portraits are used; the operator section is drawn with gears and type.
- **Layer viewer:** stays dormant until real source layers are supplied.
