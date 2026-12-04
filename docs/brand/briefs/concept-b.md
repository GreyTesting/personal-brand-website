# Prototype brief: Concept B, "Plotted" (Engineering Identity)

Owner: P01. Audience: the P02 implementer of this prototype. This brief stands alone. It is built on the platform P03 provides (Next.js App Router, TypeScript, Tailwind) and uses the shared content in `docs/brand/content-fixture.md`, word for word.

## 1. The idea in one sentence
**Every piece of work is given its own precise line drawing, plotted deterministically from its name, so the site's imagery is computed rather than borrowed, the way an engineer would make it.**

The memorable thing is the **plotted figure**: a single continuous orthogonal route with 45° chamfers, drawn like a pen plotter on a graphite drafting surface. It is generated at build time from a seed (the item's slug), so the same project always gets the same figure and no two projects share one. No photographs, no stock illustration, no icons standing in for meaning.

## 2. Light and dark
- **Dark-first.** The figures are light lines on a graphite drafting surface, and that is the concept's native state. Graphite (`#1A1C1F`) is deliberately a mid-dark, slightly blue-grey: not near-black, and with no neon accent.
- **Light is a full theme**: dark lines on a pale drafting paper, the same drawings re-coloured through tokens. It follows `prefers-color-scheme` on first visit, though the site defaults to dark when no preference is set. A footer toggle ("Dark", "Light", "System") persists the choice; set the class before paint so the wrong theme never flashes.
- Set `color-scheme` and `<meta name="theme-color">` for both.

## 3. Typography
| Role | Family | Source | Licence |
|---|---|---|---|
| All text (display, body, UI) | **Hanken Grotesk** (variable `wght` 100–900) | `github.com/marcologous/hanken-grotesk` / Google Fonts | SIL OFL 1.1 |
| Data only: figure annotations, measurements, dates in tables, code, tool input and output | **Martian Mono** (variable `wght` 100–800, `wdth` 75–112.5) | Evil Martians, `github.com/evilmartians/mono` / Google Fonts | SIL OFL 1.1 |

Verify the `OFL.txt` in each package and record the versions in `/colophon`. Self-host, subset Latin, `font-display: swap`, with metric-adjusted fallbacks.

**The mono rule is strict:** Martian Mono appears only where the text *is* data: a figure's seed, path length, coordinates, a date column, code, tool input and output. Never for navigation, labels, headings or decoration.

**Scale (rem; fluid 360 → 1280px):**
| Token | Size | Line height | Settings |
|---|---|---|---|
| `display` | 2.5 → 4.25rem | 1.02 | Hanken 600, tracking −0.035em |
| `h1` | 2.125 → 3rem | 1.06 | Hanken 600, −0.03em |
| `h2` | 1.5 → 1.875rem | 1.15 | Hanken 600, −0.015em |
| `h3` | 1.1875rem | 1.3 | Hanken 600 |
| `body` | 1.0625 → 1.125rem | 1.6 | Hanken 400 |
| `small` | 0.875rem | 1.45 | Hanken 400 |
| `data` | 0.8125rem | 1.5 | Martian Mono 400, `wdth` 87.5, `tabular-nums` |

Measure 62–72ch. Sentence case. No all-caps labels.

## 4. Colour tokens (contrast checked, WCAG 2.2 AA)
Ratios were computed with the WCAG relative-luminance formula against the page background.

**Dark (default)**
| Token | Hex | Use | Contrast vs `bg` |
|---|---|---|---|
| `bg` | `#1A1C1F` | Graphite drafting surface | — |
| `ink` | `#E6E4DF` | Text and figure lines | 13.44:1 |
| `ink-2` | `#A3A6AA` | Secondary text, annotations | 6.99:1 |
| `accent` | `#E2A23B` | The *pen*: the figure's active stroke, links on hover, focus ring, current nav | 7.70:1 |
| `figure` | `#8F9397` | Figure construction lines (the lattice ticks, dimension lines) | 5.52:1 |
| `ui-border` | `#73777C` | Inputs and controls | 3.79:1 |
| `rule` | `#5A5E63` | Decorative separators only | 2.62:1 (decorative) |

Text on an `accent` fill (if a primary button is needed): `#1A1C1F` on `#E2A23B` = 7.70:1.

**Light**
| Token | Hex | Contrast vs `bg` |
|---|---|---|
| `bg` | `#EDEEEC` | — |
| `ink` | `#1A1C1F` | 14.67:1 |
| `ink-2` | `#50555B` | 6.46:1 |
| `accent` | `#8A5300` | 5.44:1 |
| `figure` | `#6E7378` | 4.11:1 (graphics; ≥ 3:1 required) |
| `ui-border` | `#7D8288` | 3.33:1 |
| `rule` | `#9EA2A6` | 2.21:1 (decorative) |

The accent is amber ink, used sparingly. It is not a glow: no `box-shadow` halos and no blur. Selection: `accent` at 25% behind `ink`. Focus ring: 2px solid `accent`, 2px offset.

## 5. Grid and layout grammar
- **The lattice:** everything aligns to an 8px base unit. Desktop uses a 16-column grid (max width 1280px, 16px gutters, outer margin `clamp(20px, 5vw, 80px)`). Figures are drawn on a lattice whose cell equals one grid column, so drawings and text share one coordinate system.
- **Layout pattern ("text left, figure right"):** list rows put the title and summary in columns 1–8 and the figure in columns 10–16. Detail pages put the figure first, full width, then text in columns 3–11.
- **Tablet:** 8 columns, figures 100% width above their text.
- **Mobile:** single column with 20px padding; figures full-bleed at a 3:2 aspect ratio, text below.
- Separation by space and alignment. No cards and no boxed sections. A list row is separated from the next by 48px and an optional `rule` line.

## 6. Signature motif: the plotted figure
**Generator (build-time, deterministic, pure TypeScript, no dependencies):**
1. Seed = item slug (Home uses `callum-grey`). Hash it with a small stable hash (e.g. FNV-1a 32-bit) into a seeded PRNG (e.g. mulberry32). Document the algorithm in the code; same input, same output, forever.
2. Lattice: 12 × 8 cells (Home: 16 × 9).
3. Walk: start on a lattice point chosen by the PRNG. Take 18–40 steps; each step moves 1–3 cells in one of the 8 directions (orthogonal or 45°), never revisits a point and never crosses its own path. Prefer straight continuations (weight about 0.6) so the route reads as drawn rather than random. If stuck, end the route.
4. Output: one SVG `<path>` (`stroke: ink`, 1.5px, `vector-effect: non-scaling-stroke`, `stroke-linejoin: miter`), a filled dot (r = 3px) at pen-down and pen-up, faint lattice ticks in `figure`, and **one annotation** in `data` style beneath the figure: `seed ledger-of-changes · 34 segments · length 61.2u`. (The middle dot is allowed only here, because it is a data readout.) These values are real properties of the drawing, never invented.
5. Rendered as inline SVG with `role="img"` and an `aria-label`: "Plotted figure generated from the name of this project". It is decorative in meaning, so the visible annotation is `aria-hidden`.
- Each figure has the same visual weight. The only colour in it is the `accent` stroke used during the authored motion (section 7), which settles to `ink`.
- Only the Home opening and each detail page show a figure large. List rows show it small (height 96px).

## 7. Motion
- **One authored moment:** the figure on Home, and the figure on a project detail page, is **plotted** once on first view: `stroke-dashoffset` from full length to 0 over 1200ms, `cubic-bezier(0.65, 0, 0.35, 1)` (a plotter accelerates and decelerates). The stroke is drawn in `accent` and cross-fades to `ink` over 300ms when finished; the pen-down dot appears first and the pen-up dot last. Run it with the IntersectionObserver at the moment the figure is ≥ 50% visible, once per page per session.
- Everything else is instant: link and hover states 100ms colour change, no page transitions, no list-row animation.
- **Reduced motion:** the figure renders complete in `ink` immediately. No dash animation.
- Never: looping animations, idle drawing, cursor-reactive figures, parallax, scroll-scrubbed motion.

## 8. Homepage section plan
1. **Header:** B3 monogram (24px, `ink`) left; nav right in `small` weight 500; current page in `accent` with a 2px underline offset by 6px.
2. **Opening:** text in columns 1–7: `display` "Callum Grey", `roleLine` as `h2` weight 400 in `ink-2`, then `intro`. Figure in columns 9–16, seed `callum-grey`, lattice 16 × 9, with its data annotation. This is the authored moment.
3. **Selected projects:** `h2` "Selected projects". Three rows: title (`h3`), summary, then year, role and type as a plain text line in `ink-2` (the year in `data` style). Each row's own small figure sits to the right. The whole row is a link.
4. **Tools:** `h2` "Tools". The Token inspector row includes a live, **non-interactive preview** of its output for the fixture's sample token (header and payload in `data` style). Link: "Open the token inspector".
5. **Writing:** `h2` "Writing". Three rows; date in `data` style, title, dek. No figures here, so writing stays distinct from made things.
6. **Contact:** the fixture contact line at `h2` size; email placeholder.
7. **Footer:** nav, Security, Colophon, profile placeholders, theme toggle, ©, and B1 monogram at 16px as a small sign-off.

## 9. Secondary page: Project detail (`/projects/ledger-of-changes`)
- Full-width figure first (seed `ledger-of-changes`, lattice 12 × 8, aspect 3:2 on desktop, 4:3 on mobile) with its data annotation. Authored moment plays here.
- Under it: `h1` title, then the summary.
- **Spec block:** a two-column definition list (`<dl>`) in columns 3–11: Year, Role, Type, Stack (comma-separated text), Links. Labels in `ink-2`, values in `ink`; year in `data` style.
- Body: Context, Constraints, Approach, Outcome (omit when empty; never invent). Code blocks and any numeric tables use `data` style.
- End: "Next project" row with its small figure; then the contact line.

Also build the **Projects index** (rows with small figures) and the **Token inspector** (states: empty, valid, invalid; input and output in Martian Mono; the privacy line visible above the input). Other routes may be stubs.

## 10. Mobile approach (360–767px)
- Header: monogram left, a "Menu" text button right, opening a full-screen list (focus trapped, `Esc` closes, focus returns).
- Home opening: text first, then the figure full-bleed at 3:2. The figure must stay legible: lattice reduced to 10 × 7 at this width (same seed, re-plotted).
- List rows: figure (height 72px) above the title, not beside it.
- Touch targets ≥ 44×44px. 200% text zoom at 360px with no horizontal scroll.

## 11. Monogram
- **Primary:** `docs/brand/monogram/b3-shared-baseline.svg`, header, ≥ 24px, `ink`.
- **Favicon:** `b1-native-grid.svg` (pixel-exact at 16px). Provide it as SVG plus a 32px PNG fallback.
- `b2-plotted-trace.svg` is a reference for the figure style; it is not used as a mark.

## 12. Don'ts (specific to this concept)
- No terminal or hacker cosplay: no green-on-black, scanlines, blinking cursors, typed-out text, ASCII art or code rain.
- No circuit-board, network-node, globe or "threat map" imagery. The figure is a plotted route, not a PCB: no component symbols or via grids.
- No neon, glow, bloom, blur or glass. The amber is ink, not light.
- No background grid patterns across the page. The lattice is visible only inside a figure.
- No monospace outside data. No all-caps labels. No `01 / 02 / 03` section numbers.
- No random figures at runtime: generation is deterministic and done at build time.
- No cards, pills, badges, shadows or gradients.

## 13. Acceptance criteria
1. Uses the content fixture exactly; placeholders visible; nothing invented.
2. Home, Projects index, Project detail (`ledger-of-changes`) and a working Token inspector (empty, valid, invalid) are implemented; other routes are stubs.
3. The figure generator is deterministic: a unit test asserts identical SVG output for the same seed across two runs, and different output for the three fixture slugs. No path self-intersects (test it).
4. Every figure annotation shows true properties of its own drawing.
5. Both themes implemented, with the token values above (spot-checked on the rendered page); dark is the default with no preference.
6. One authored motion per page (the plot); reduced motion renders figures complete and static.
7. Keyboard complete with visible focus; skip link; menu focus management.
8. axe reports no serious or critical issues; figures have correct roles and labels.
9. CLS < 0.05 on Home; figures are inline SVG with fixed aspect boxes, so no shift.
10. Screenshots at 360, 768 and 1280px in dark and light, plus a reduced-motion capture, delivered for P01 critique.
