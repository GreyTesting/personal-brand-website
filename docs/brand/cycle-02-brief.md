# Cycle 02 brief: from the "Plotted" prototype to the site

Owner: P01. Audience: the Cycle 02 implementer (P02) and reviewers (P03, P04). Status: for M00 review.

- **Starting point:** branch `proto/concept-b` at `6267e2c` (Gate A, D-018).
- **Normative spec:** `docs/DESIGN.md`. This brief lists **what changes** from the prototype, ranked by priority. Each item has testable acceptance criteria. If this brief and DESIGN.md disagree, DESIGN.md wins.
- **Inputs:** `reports/gate-a/summary.md`, P01 critique, P04 review of B (Lantern), owner decisions D-018 to D-021.
- **Out of scope:**
  - Platform performance. The render-blocking bootstrap scripts and compression belong to P03 (Gate A finding M1).
  - Real content (Gate B).
  - Domain purchase (D-021: planning only).

## Priority summary
| # | Change | Why | Size |
|---|---|---|---|
| A | Figure composition: route grammar R1–R10 | Figures read as random "lightning bolts" (P01 critique; the main Gate A weakness of B) | M |
| B | Carry the motif into About, Experience, Writing and Tools, with a purpose on each | Pages without a figure read as a generic editorial layout (P04, P01) | M |
| C | Project-detail fact sheet in a baseline-aligned margin column | Better scan of facts, keeps the body measure; the best idea from Concept A | S |
| D | Mobile full-bleed figure, 768px order fix, one canonical figure per seed | Prototype deviations from the brief (P04 L2) and re-plotting at mobile | S |
| E | Craft pass | Small defects found at Gate A | S |
| F | Final marks and favicon | Lock the identity; the trademark check is still owed | XS |

---

## A. Figure composition (highest priority)
**Problem.** The prototype's walk (`src/lib/plot.ts`) has four faults:
- It takes 1–3-cell steps in 8 directions with only the 180° reversal forbidden. It counts every step as a "segment", and allows 135° turns.
- That produces dense zigzags with acute angles, which read as lightning bolts or arrows (Home hero; `quiet-hours`).
- Its readout over-counts segments, because collinear steps are counted separately.
- It re-plots a different figure on mobile (Home hero: 40 segments at 1280px, 20 at 360px).

**Change.** Replace the walk with the **route grammar in DESIGN.md §7.2 (rules R1–R10)** and the generation procedure under it. In short:
- Orthogonal runs of 2 cells or more.
- Diagonals only as one-cell chamfers or a single long cut.
- Turns of 45° or 90° only.
- One cell of margin, no self-contact.
- A settled orthogonal finish, start and end well apart.
- The route fills and centres in the frame, with bounded density.
- Collinear steps merge into one segment.

This turns figures into the same chamfered language as the B2 and B3 marks, so the mark and the imagery become one system.

**Reference.** I implemented the rules in scratch Python, with an incremental generator that only proposes moves keeping R1, R3, R5 and R7 and then validates R1–R10. It passed **2,006 of 2,006 seeds** at 12 × 8 and at 16 × 9, with a median of 4 attempts and a 99th percentile of 29–37 attempts. That took about 1–2 seconds for all 2,006 in CPython. See `docs/brand/figures/route-grammar-sample.png`: 18 seeds rendered. It is illustrative, because a different PRNG gives different routes. The prototype's FNV-1a + Mulberry32 seeding stays.

**Acceptance criteria (unit tests in `tests/unit/plot.test.ts`):**
1. For the 8 fixture slugs (3 projects, 2 tools, 3 articles), `callum-grey`, and 2,000 generated slugs (`item-0` … `item-1999`), every route satisfies R1–R10 at its kind's lattice. Each rule is a separate named assertion, so a failure names the rule.
2. Same seed and kind give a byte-identical SVG `d` across two runs.
3. The readout's `segments` equals the number of merged runs. `length` equals the computed route length to 0.1.
4. If a seed exhausts its attempts, the generator tries `~1` … `~8`. If it still fails, the build fails with the seed name. The readout shows the effective seed.
5. Generation time for all fixture figures is below 200ms in total in CI (build-time only; there is no runtime generation).
6. **Visual gate:** P01 approves a rendered contact sheet of 24 seeds (the fixture slugs plus `item-0` … `item-14`) at row and detail sizes in both themes before merge. If P01 rejects it, the fix is a parameter change recorded in DESIGN.md §7.2, never a hand-edited figure.

## B. Motif with a purpose on every page type
The figure must appear where it **means** something and stay off pages where it would only decorate (DESIGN.md §6, §7.1, D-025).

| Page | Change | Purpose | Acceptance criteria |
|---|---|---|---|
| **About** | Add the `callum-grey` hero figure (the same canonical figure as the Home hero) with its readout. Add three sections as placeholders: "Approach", "Security thinking" and "How the figures are made". The last explains the generator in three plain sentences: seeded from a name; fixed rules; true readout. | Identity: this figure is Callum's. Credibility: explaining the generator *shows* engineering. Security: explicit, in words (D-010). | Figure present in both themes, and identical (same `d`) to Home's. Three `h2` sections present. Plotting motion on first view, honouring reduced motion. |
| **Experience** | Add the **sequence figure** (DESIGN.md §7.4): a vertical plotted route with one dot per entry, aligned to each entry's title baseline. | Sequence is real information, so numbering-like structure is earned. | Dot centres within ±2px of the title baselines at 360, 768 and 1280px. Equal gaps while dates are placeholders. Placeholder entries use `--figure` dots. Static (no motion). |
| **Writing** | Index: **no figures** (dates in Hanken tabular, D-026). Article: add the **end figure** (240px, seeded from the slug) with its readout after the last paragraph, before "Next article". | The figure works as a signature at the end of a piece, not decoration on a list. | The end figure follows the body on every article. The index shows no mono dates. |
| **Tools** | Index: add a **row figure** per tool (seeded from the tool slug). Tool pages: **no figure** (operate mode). | The tools get their own identity in the index, while the tool itself stays uncluttered. | 3 tool rows have figures (including the text hasher placeholder). Tool pages contain no figure SVG. |
| **404** | Small figure that stops after its first 2 segments (pen lifted early); message "This page doesn't exist." plus links to the main sections. | A quiet, on-brand recovery. | Renders in both themes; links work. |

Contact, Security and Colophon stay figure-free. The Colophon gains a short "Figures" paragraph stating the rules and the PRNG, as placeholder copy until P01 writes the final text.

## C. Project-detail fact sheet (from Concept A)
**Change.**
- On desktop (≥ 1024px), after the full-width figure, set the title block (breadcrumb, `h1`, summary) and body in columns 1–10.
- Put the fact sheet `<dl>` (Year, Role, Type, Stack, Links) in columns 12–16, with **its first line aligned to the title's first baseline**, as in Concept A's margin.
- Below 1024px, the fact sheet follows the summary as now.
- Omit empty fields (`paper-trail` has no Stack row).

**Acceptance criteria:**
1. At 1280px, the fact sheet's first-line baseline is within ±2px of the `h1` first baseline. Check with `getBoundingClientRect` plus font metrics, or a screenshot diff.
2. The body measure stays ≤ 72ch.
3. Mobile and tablet order: figure, breadcrumb, title, summary, fact sheet, body.
4. No "None" or empty `dd`.

## D. Mobile and tablet layout fixes
1. **One canonical figure per seed and kind** (D-024). Remove the `plot-narrow` mobile re-plot (`10 × 7`). Every viewport uses the same figure, scaled. *Test:* the Home hero `d` attribute is identical at 360px and 1280px.
2. **Mobile full-bleed.** Below 768px, the Home hero and the project detail figure run edge to edge (negative inline margin equal to `--margin`). The readout stays inside the content margin. *Test:* the figure's bounding box width equals the viewport width at 360px and 390px, and there is no horizontal scroll.
3. **768px order.** On tablet, the name and intro come **before** the hero figure. *Test:* at 768px, the `h1` top is above the figure's top.
4. **Row figures on mobile:** at full content width above the title, left-aligned with the readout. On desktop, left-align figures in their column to the readout rule; they are centred now (P04 L3). *Test:* figure left equals readout left, ±1px, at every width.

## E. Craft pass
| # | Item | Change | Acceptance criterion |
|---|---|---|---|
| E1 | Curly quotes | Typographic quotes and apostrophes in all rendered copy (catalog strings: `"what could go wrong?"`, `I've`, and others). Words unchanged. | A unit test fails on any straight `'` or `"` in rendered text nodes, except inside code and tool output. |
| E2 | Readout wrap | Readout items are `nowrap`. Below 480px, use the intentional two-line format (DESIGN.md §7.5). | No line in any readout contains a single orphaned item at 320, 360 and 390px. |
| E3 | Contact link | The contact sentence becomes an `h2` (not a link), followed by a separate text link to `/contact` labelled "Contact details". The email placeholder stays plain text. | No link is longer than one line at 1280px. |
| E4 | Breadcrumbs | Parent link(s) only, `nav[aria-label="Breadcrumb"]`, each link with a hit area of at least 44px (P04 L1: 22px now). | Hit area ≥ 44×44 at 360px. |
| E5 | Footer link targets | All footer links have a hit area ≥ 44×44 (P04 L1: About 38px, Tools 33px wide). Profile placeholders must not link to `#`: render `[PLACEHOLDER: GitHub]` and `[PLACEHOLDER: LinkedIn]` as plain text until real URLs are approved. | No `href="#"` anywhere; hit areas ≥ 44 at 360px. |
| E6 | Placeholder styling | Placeholders are plain text with `data-placeholder`, never underlined (a lesson from Concept C). | No placeholder element has `text-decoration` other than `none`. |
| E7 | Dates | Writing and project dates use Hanken `tabular-nums`, not mono (D-026; P04 nit). | Computed `font-family` on dates is Hanken. |
| E8 | Token inspector empty submit | Shows "Paste a token to decode it." instead of the invalid-token error (P04 nit). | e2e test covers it. |
| E9 | Scrollbar and browser surfaces | `scrollbar-color`, `::selection`, `caret-color` and `theme-color` follow the theme (DESIGN.md §3.1). | Visual check in both themes. |
| E10 | Approach paragraphs | Project detail renders the fixture's three Approach paragraphs (one now). | 3 `p` elements under Approach. |
| E11 | CSS structure | Split the single ~860-line `global.css` addition into layers or files: tokens, shell, rows, figure, tools, prose (P04 L4). | No CSS file over 400 lines; there are no hex values outside the tokens file. |
| E12 | Error colour | Add `--error` (DESIGN.md §3.1) for invalid tool input; the border and message use it. | Ratios as in DESIGN.md; axe passes. |

## F. Marks and favicon
- **Header:** B3 "shared baseline" at 24px in `--ink`, inside a 44×44 home link labelled "Callum Grey, home". This keeps the prototype's choice.
- **Favicon:** B1 "native grid", **with the graphite background baked in** (light glyph on `#1A1C1F`) and no colour-scheme media query inside the SVG, so it stays visible on any tab strip. This is the failure mode found in Concept C. Ship:
  - `icon.svg`
  - a 32px PNG
  - a 180px `apple-touch-icon` with 20px padding
- **Footer sign-off:** B1 at 16px.
- **Open Graph:** a 1200×630 build-time image with the `callum-grey` hero figure and the name (DESIGN.md §4).
- **Trademark:** B1 and B3 are original constructions (`docs/brand/monogram/README.md`). **A trademark similarity check is still owed before public launch** (D-027): owner or M00 to arrange it, before Gate B.

**Acceptance criteria:**
1. The favicon is legible at 16px and 32px on light (`#DEE1E6`) and dark (`#202124`) tab strips. Show it with a screenshot, using the same method as P01's Gate A favicon check (kept outside the repo).
2. The header mark link is 44×44.
3. The OG image renders and contains no placeholder text other than the name.

---

## Definition of done for Cycle 02 design work
- Every item A–F meets its acceptance criteria. Lint, typecheck, unit, e2e and axe pass in both themes at 390 and 1280px.
- Screenshots at 360, 768, 1280 and 1600px in both themes for: Home, Projects, Project detail, Tools, Token inspector, Writing, Article, About, Experience and 404. Also the 24-seed contact sheet and the favicon render.
- P01 critiques the rendered result (visual gate for A), and P04 reviews accessibility and security.

## Open items (not blocking Cycle 02)
1. **Trademark similarity check** for B1 and B3: owner or M00, before Gate B (D-027).
2. **Final copy** for About ("Security thinking", "How the figures are made") and the Colophon "Figures" paragraph: P01 drafts, owner approves at Gate B.
3. **Proportional Experience gaps** once dates are verified (DESIGN.md §7.4).
