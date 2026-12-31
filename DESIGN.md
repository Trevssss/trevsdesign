# Trevs Design: the wall

Source of truth for the interface. Read it before touching layout, colour or motion.

## The idea
Three facts only this studio has:
1. The posters are the strongest thing it owns, so they are the hero, not decoration.
2. One person makes the poster and the website, so the page never cuts between them. One becomes the other.
3. It works from Nigeria, where walls get postered and painted with POST NO BILL.

The site is a painted wall with real work pasted on it. Services are told as what they do to a customer:
**Stop** (campaigns), **Remember** (identity), **Act** (websites), **Stay** (care).

**Motif:** pasted paper. Sheets unroll, lift at the corner, peel and overlap. The paste-brush stroke is the small version of it (list markers, FAQ toggles, loading).

## Colour
| Token | Value | Role |
|---|---|---|
| `--wall` | `#86BEFF` | Painted wall, page heads, highlight. Always with ink text |
| `--ink-fixed` | `#11100E` | Type, header labels, primary buttons |
| `--sheet` | `#F2F0EB` | Paper |
| `--press-red` | `#B4230E` (dark pages `#FF8A6B`) | Errors and the wall stencil only |

`--paper`, `--ink` and `--color-*` change with the theme. `--wall`, `--ink-fixed` and `--sheet` never do. Portfolio panels take their field from the artwork itself.

## Type
- **Big Shoulders Display 900**, uppercase, line height 0.82 to 0.9. Headlines only.
- **Bricolage Grotesque** for everything read. Sentence case.
- The display face has no naira sign, so prices are always set in Bricolage (`.price`).
- The whole scale hangs off `html { font-size: 84% }` (87.5% on phones), because Trevor wants the site to feel zoomed out. Headline sizes in `vw` need changing separately. Do not use CSS `zoom`: it breaks pinned scenes.

Trevor does not like yellow. Do not bring it back.

## Shape
Controls are curved: buttons, tabs, header and dock are pills (`--round`), fields use `--round-field`, cards use `--round-card`. Pasted paper and posters keep square corners. Shadows only under paper and the phone dock. Paper may sit up to 7 degrees off square, text blocks never more than 2.

## Homepage storyboard
| Scene | What is seen | What moves |
|---|---|---|
| Make them stop | Sky blue wall, four real pieces | Posters unroll; corners lift under the pointer |
| Walk in | Born to Stand Out fills the screen | Camera pushes in, then travels down the poster |
| Make them remember | A brand kit under the poster | The poster peels off; the kit lands. The visitor types a name and picks a colour |
| Make them act | A phone with their website | Their brand colour floods the screen. The order button works |
| Off the wall | Five pieces, one panel each | Panels stack and sink back |
| Four jobs, estimate | Verbs and prices, live estimator | Verbs slide on scroll |
| Trevor | One sentence | Words light up as it is read |
| Process | Four notes | A paste stroke joins them |
| This space is yours | Empty sheet with their name | It unrolls |

## Motion rules
- Native scroll only. Nothing hijacks the wheel.
- `src/components/home/paper.ts` draws the posters (WebGL2, no library). It reads positions from the DOM, so layout stays in CSS. Without WebGL the plain images show.
- With reduced motion or no JavaScript, the scenes stack as still pages.
- Phones get their own layout for every scene in `home.css`.

## Voice
Plain and direct. Say what happens. No invented clients, reviews, results or numbers. Concepts are always labelled as concepts. Business facts (prices, times, terms, account details) live in `src/content` and only Trevor changes them.

## Avoid
Gradients as decoration, glass, blobs, gears, icon sets, rows of identical cards, small uppercase labels above every heading.
