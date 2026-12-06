# Design system: "Plotted"

> **SUPERSEDED AS CREATIVE DIRECTION (D-040, 2026-12-06).** The owner rejected "Plotted". §1–§7 and the aesthetic parts of §9–§11 (figures, lattice, readouts, marks, palette, typography, tokens, page compositions, rationale) are no longer requirements, and Gate A2 concept work must not reuse or rename them. §8 (accessibility) and the engineering, security, performance and reduced-motion requirements stay binding. This file describes the current `main` build, kept at tag `plotted-baseline-2026-12-06`, until a Gate A2 direction replaces it.

> **Normative.** Gate A chose Concept B "Plotted" (D-018). This file is the design system for the site. "Must" and "never" are requirements; "should" is a strong default that needs a written reason to break. Where this file and `docs/brand/briefs/concept-b.md` disagree, **this file wins** (D-022). P01 owns this file; changes go through a PR reviewed by M00.
>
> Changes from the prototype, in priority order: [`brand/cycle-02-brief.md`](brand/cycle-02-brief.md). Background: [`brand/positioning.md`](brand/positioning.md), [`brand/information-architecture.md`](brand/information-architecture.md), [`brand/skills-evaluation.md`](brand/skills-evaluation.md), [`reports/gate-a/summary.md`](reports/gate-a/summary.md).

## 1. The idea
Every piece of work gets its own precise line drawing, plotted deterministically from its name. The imagery is computed, not borrowed, and each drawing reports true facts about itself. **The figure is the one bold thing; everything around it is quiet, exact and readable.**

Security is part of the brand through **content and behaviour**, never imagery (D-010): client-side tools with stated privacy and limits, explicit security thinking in About, Experience and Tools, no trackers, and a visible security policy.

## 2. Principles
1. **One bold thing per page.** The figure is that thing on pages that have one (§7). Pages without a figure get their character from type and space alone.
2. **True or absent.** No invented facts, metrics, logos or outcomes. Figure readouts report real properties of their drawing. Placeholders stay visibly `[PLACEHOLDER: …]`.
3. **Structure must mean something.** Rules, numbers and labels only when they encode information. No eyebrows, decorative section numbers or `→` on links.
4. **Monospace is machine data only:** seeds, measurements, code, tokens, tool input and output. Never for dates, labels, navigation or headings (D-026).
5. **Hierarchy through type and space**, never shadows, glow, blur, glass or gradients.
6. **Respect the reader:** their theme, motion preference, text size and input method.

## 3. Tokens
Token names are the CSS custom properties. Implement them in one tokens file, with no hex values elsewhere in the code.

### 3.1 Colour
Dark is the default when the reader has no stored choice and no `prefers-color-scheme: light`. Ratios are WCAG 2.x contrast against the background named in the right-hand column, computed by P01.

| Token | Dark | Light | Use | Ratio, dark / light |
|---|---|---|---|---|
| `--bg` | `#1A1C1F` | `#EDEEEC` | Page (graphite / drafting paper) | — |
| `--surface` | `#22252A` | `#E3E4E2` | Code blocks, tool input and result panels only | — |
| `--ink` | `#E6E4DF` | `#1A1C1F` | Text, figure route | 13.44 / 14.67 on `bg`; 12.10 / 13.39 on `surface` |
| `--ink-2` | `#A3A6AA` | `#50555B` | Secondary text, readouts | 6.99 / 6.46 on `bg`; 6.29 / 5.90 on `surface` |
| `--accent` | `#E2A23B` | `#8A5300` | The pen: links (hover), current nav, focus ring, plotting stroke | 7.70 / 5.44 on `bg`; 6.93 / 4.96 on `surface` |
| `--on-accent` | `#1A1C1F` | `#EDEEEC` | Text on an accent fill (primary button only) | 7.70 / 5.44 |
| `--error` | `#F08A80` | `#A8322D` | Validation messages and invalid input borders | 7.04 / 5.71 on `bg`; 6.33 / 5.21 on `surface` |
| `--ui-border` | `#73777C` | `#7D8288` | Input and control borders (meaningful UI, ≥ 3:1) | 3.79 / 3.33 on `bg`; 3.41 / 3.04 on `surface` |
| `--figure` | `#8F9397` | `#6E7378` | Figure construction marks that carry meaning (sequence nodes on Experience) | 5.52 / 4.11 |
| `--lattice` | `#5A5E63` | `#9EA2A6` | Lattice ticks inside figures. **Decorative only.** | 2.62 / 2.21 |
| `--rule` | `#5A5E63` | `#9EA2A6` | Hairline separators. **Decorative only:** never the only cue for a boundary or state. | 2.62 / 2.21 |

**Browser surfaces:**
- `::selection`: background `--accent` at 25% opacity, text `--ink`.
- `caret-color`: `--accent`.
- Scrollbar: `scrollbar-color: var(--ui-border) var(--bg)`.
- `color-scheme` matches the theme.
- Both `<meta name="theme-color">` values follow the active theme, including a manual choice.

**Rules:**
- The accent is ink, not light. No `box-shadow` halos, no blur, no accent fills larger than a button.
- A colour must never be the only signal. Links stay underlined, errors carry text, and the current nav item carries `aria-current` and an underline.

### 3.2 Typography
| Family | Role | Source and licence |
|---|---|---|
| **Hanken Grotesk** (variable, shipped at `wght` 400–600) | All text | `github.com/marcologous/hanken-grotesk`, SIL OFL 1.1 |
| **Martian Mono** (shipped at `wght` 400, `wdth` 87.5) | Machine data only (principle 4) | `github.com/evilmartians/mono`, SIL OFL 1.1 |

Both are self-hosted Latin subsets with metric-adjusted fallbacks. Preload Hanken with `font-display: optional`. Load Martian at low priority when machine data enters the viewport. **No other families. No italic files** (use weight for emphasis; `<em>` renders as `font-weight: 500`).

| Token | Size (fluid between 360 and 1280px) | Line height | Weight | Tracking | Use |
|---|---|---|---|---|---|
| `--size-display` | `clamp(2.5rem, 1.815rem + 3.043vw, 4.25rem)` | 1.02 | 600 | −0.035em | Home name only |
| `--size-h1` | `clamp(2.125rem, 1.783rem + 1.522vw, 3rem)` | 1.06 | 600 | −0.03em | Page titles |
| `--size-h2` | `clamp(1.5rem, 1.353rem + 0.652vw, 1.875rem)` | 1.15 | 600 | −0.015em | Section titles |
| `--size-h3` | `1.1875rem` | 1.3 | 600 | 0 | Row titles |
| `--size-lede` | `clamp(1.1875rem, 1.12rem + 0.3vw, 1.375rem)` | 1.45 | 400 | 0 | Role line, summaries on detail pages |
| `--size-body` | `clamp(1.0625rem, 1.038rem + 0.109vw, 1.125rem)` | 1.6 | 400 | 0 | Body |
| `--size-small` | `0.875rem` | 1.45 | 400 / 500 for labels | 0 | Meta, footer, labels |
| `--size-data` | `0.8125rem` | 1.5 | 400 | 0 | Mono, `font-stretch: 87.5%`, `tabular-nums` |

**Rules:**
- Body measure is 60–72ch. Headings use `text-wrap: balance`; body uses `text-wrap: pretty`.
- Sentence case everywhere. No all-caps text and no letter-spaced labels.
- Dates, years and counts in running text use Hanken with `font-variant-numeric: tabular-nums` (D-026).
- Curly quotes (’ “ ”), a real ellipsis (…), en dashes in ranges (2024–2026), and non-breaking spaces in units (`49.2&nbsp;u`).
- Inline `code` in prose is `0.9em`; `--size-data` is for readouts, code blocks and tool output.
- Category values display as labels ("Software", "System", "Research"), never as raw lowercase data.
- Type sizes are in `rem`. Layout must survive 200% text zoom at 360px with no horizontal scroll and no clipped text.

### 3.3 Space, layout and shape
| Token | Value |
|---|---|
| `--space-1` … `--space-10` | 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px (as `rem`) |
| Section gap | `--space-9` desktop, `--space-8` below 768px |
| Row gap (list rows) | `--space-7` desktop, `--space-6` below 768px |
| `--page-max` | 1280px content, centred |
| `--margin` | `clamp(20px, 5vw, 80px)` |
| Grid | 16 columns ≥ 1024px; 8 columns 768–1023px; 1 column < 768px. Gutter 16px. |
| `--radius-control` | 2px (inputs and buttons only) |
| Everything else | Radius 0. No cards, no boxed sections, no shadows. |

**Breakpoints:** `< 768px` mobile, `768–1023px` tablet, `≥ 1024px` desktop. Design and test at 360, 768, 1280 and 1600px.

### 3.4 Motion
| Token | Value | Use |
|---|---|---|
| `--dur-state` | 100ms, `ease` | Colour and underline changes on hover and press |
| `--dur-plot` | 1200ms | The plotting moment |
| `--ease-plot` | `cubic-bezier(0.65, 0, 0.35, 1)` | Plotting (a plotter accelerates and settles) |
| `--dur-settle` | 300ms | Accent stroke cross-fading to `--ink` after plotting |
| `--ease-out` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Settle |

**Rules:**
- **One authored moment per page at most:** the figure plots once, the first time it is ≥ 50% visible, once per page per session (§7.6).
- Everything else is instant or `--dur-state`. No page transitions, no entrance fades, no parallax, no scroll-linked motion, no loops. The mobile menu opens instantly.
- Animate only `stroke-dashoffset`, `opacity` and `color`. Never `transition: all`.
- **Reduced motion** (`prefers-reduced-motion: reduce`): figures render complete in `--ink` at first paint. `document.getAnimations()` is empty.

## 4. Marks
- **Header mark:** B3 "shared baseline" (`docs/brand/monogram/b3-shared-baseline.svg`), drawn in `--ink`, 24px tall, inside a 44×44 link to `/`, labelled "Callum Grey, home".
- **Favicon:** B1 "native grid" (`b1-native-grid.svg`), **with its own graphite background baked in**, so it reads on any browser tab strip (light-on-graphite; no `prefers-color-scheme` inside the SVG). Ship it as SVG, a 32px PNG, and a 180px `apple-touch-icon` PNG with 20px padding.
- **Footer sign-off:** B1 at 16px beside the © line.
- **Open Graph image:** 1200×630, `--bg` dark, the canonical `callum-grey` hero figure plus "Callum Grey" set in Hanken 600. Generated at build.
- **Trademark similarity check owed** before public launch (D-027). B1 and B3 are original constructions, but a check has not been done.

## 5. Components
Every interactive component must have the states listed in its row. "Focus" always means a 2px solid `--accent` outline, 2px offset, square corners, shown on `:focus-visible` only. **Minimum hit area is 44×44 CSS px for every interactive element at every width** (D-029). Use padding or a stretched pseudo-element; never shrink the visible type to fit.

| Component | Anatomy | States and behaviour |
|---|---|---|
| **Skip link** | First focusable element; "Skip to content" | Off-screen until focused; on focus, top-left on `--bg` with a focus ring |
| **Site header** | Mark (left); desktop nav (right): About, Experience, Projects, Tools, Writing, Contact; 1px `--rule` bottom border | Current item: `--accent` text, 2px underline offset 6px, `aria-current="page"`. Hover: underline. Below 768px the nav is replaced by a "Menu" text button |
| **Mobile menu** | Native `<dialog>` (modal), full screen, `--bg`; "Close" button top right; nav items at `--size-h2` | "Close" is `--ink` (accent is reserved for current and focus). Below the nav, after a 1px `--rule`: Security and Colophon, then the theme control. Opens instantly with focus on the first nav link; Tab cycles inside; `Esc` and "Close" close it and return focus to "Menu"; body scroll locked; `overscroll-behavior: contain` |
| **Row link** (projects, tools, writing) | Title (`h3`), summary (`ink-2`), meta line; optional row figure. The whole row is one link via a stretched `::after` on the title link | Hover: title underline. Focus: ring around the whole row. Active: title `--accent`. No movement, no background change |
| **Text link** | Underlined, 1px, `text-underline-offset: 0.2em` | Hover and active: `--accent`. Visited: same as default. Links to external sites get "(external)" as visually hidden text, not an icon |
| **Breadcrumb** | `nav[aria-label="Breadcrumb"]`, parent links only (no "Home", no current page); separator `/` in `ink-2`, `aria-hidden` | Each link ≥ 44px tall. Example: "Projects" on a project page. On project detail it sits **above** the figure |
| **Figure** | §7 | Static; plotting; settled; reduced-motion |
| **Figure readout** | `seed {seed} · {n} segments · length {l} u` (the middle dot is allowed here only, as data) | `aria-hidden`; items are `white-space: nowrap` and wrap only between items; no orphan item (§7.5) |
| **Fact sheet** | `<dl>`: Year, Role, Type, Stack, Links | Desktop: margin column aligned to the title's first baseline. Mobile and tablet: after the summary. Empty fields are omitted, never shown as "None" |
| **Theme control** | Radio group "Theme": Dark, Light, System (native radios, styled as text) | Checked: `--accent` and underline. Persists to `localStorage`. Applied before first paint by the same-origin script. Each option ≥ 44×44 |
| **Button, primary** | `--accent` fill, `--on-accent` text, radius 2px. **Tools only** (for example "Decode token") | Hover: underline the text. Focus ring. Active: fill opacity 0.9. Disabled: never; validate on submit instead |
| **Button, secondary** | Text button with underline (for example "Use the sample token", "Copy result") | Same as text link. "Copy result" changes to "Copied" for 2s, announced in a polite live region |
| **Text input and textarea** | Visible `<label>` above; 1px `--ui-border` border on `--surface`; mono for token and code input | Focus: ring. Invalid: border `--error`, message below in `--error` with an `aria-describedby` link, focus moves to the field on submit. Never block paste. `spellcheck="false"`, `autocapitalize="off"` for machine input |
| **Tool result** | `--surface` panel; mono content; labelled sections ("Header", "Payload") | Empty: "Paste a token to decode it." (not an error). Valid: content. Invalid: specific message (fixture). Too large: "Enter a token up to 16 KB." Live region: polite |
| **Code block** | `--surface`, mono `--size-data`, horizontal scroll inside the block only, `tabindex="0"` with a label when it scrolls | Focus ring when scrollable |
| **Token notes** (Token inspector) | "Notes" list of the conditions that apply, with the owner-confirmed wording (D-035; cycle-03-brief §3) | **Tool page:** above "Header"; "Unsecured." and "Expired." labels at weight 600 in `--error`. **Home preview:** the same words, but quiet. The list comes after the Header and Payload panels, in `--size-small` and `--ink-2`; every label is weight 600 in `--ink-2`, with no `--error` on Home |
| **Sidenote** (articles) | Desktop (≥ 1024px): margin column aligned to its reference's line; the matching footnote is removed from layout and the accessibility tree. Below 1024px: no sidenote; the footnote is the note, linked both ways | Works without JavaScript: the reference links natively to whichever note is shown; focus ring on the note |
| **Contact block** | `h2` sentence (not a link) set at `--size-lede`, weight 500, `--ink`, max 34ch: a quiet close, not a call to action; then the email as a separate text link labelled with the address, then "Contact details" | See cycle-02-brief §E and cycle-03-brief §2.6 |
| **Placeholder text** | Rendered as plain text exactly as written, with `data-placeholder` | **No underline, dotted or otherwise.** Placeholders must never look like links. The one exception is a placeholder that *is* a link's text (for example a row title): it takes that link's states |
| **Footer** | Nav repeated; Security, Colophon, profiles; theme control; B1 + "© Callum Grey, {year}" | All links ≥ 44px hit area; current page marked as in the header |

## 6. Layout grammar by page type
Column numbers refer to the 16-column desktop grid. Below 768px, page sections stack in source order and each footer link group uses two columns. Lattice marks keep their fixed CSS-pixel sizes in §7.3 at every breakpoint.

| Page | Desktop (≥ 1024px) | Tablet (768–1023px) | Mobile (< 768px) |
|---|---|---|---|
| **Home** | Opening: text in cols 1–7 (name, role line, intro), hero figure in cols 9–16, offset vertically so the name's first baseline lies on a lattice row of the figure (±2px). Then sections: Selected projects (rows: copy 1–8, row figure 10–16, left-aligned, 176px high), Tools (Token inspector row plus a read-only decoded preview; on Home the preview's notes are quiet, §5 Token notes), Writing (rows, no figures), Contact block | **Name and intro first**, hero figure below at full content width. Rows: copy in cols 1–5, row figure **beside** it in cols 6–8, 128px high | Name and intro, then the hero figure **full-bleed** (edge to edge, at its own aspect). Row figures sit above each row's title, left-aligned, at full content width |
| **Projects index** | `h1`, one-line intro, rows as on Home | As Home (figure beside the copy) | Rows with figure above the title |
| **Project detail** | Breadcrumb first. Detail figure left-aligned to col 1 at its canonical aspect ratio and within the height cap in §7.3. Its readout follows §7.5: the rule measures the figure, not the column. Then, `--space-7` below the readout, the title block in cols 1–10 with the **fact sheet in cols 12–16, its first line aligned to the title's first baseline** (D-028). Body sections (Context, Constraints, Approach, Outcome) in cols 1–10. Next project row. Contact block | Breadcrumb, then the figure fitted to the same cap and aspect ratio, then title, summary, fact sheet (`dl`) and body | Breadcrumb, then the figure full-bleed at its canonical aspect ratio, then title, summary, fact sheet and body |
| **Tools index** | `h1`, intro (which states "Runs entirely in your browser. Nothing is sent or stored." once for the page); rows for **built tools only**, each with a row figure seeded from the tool slug | As Projects | As Projects |
| **Tool page** | **Operate mode: no figure.** Breadcrumb, `h1`, purpose. Privacy and limitations lines **above** the input. Tool in cols 1–12 | Single column | Single column |
| **Writing index** | `h1`, intro; rows with date (Hanken tabular) in cols 1–3, title and dek in cols 5–14. No figures | Date above title | Date above title |
| **Article** | Reading column cols 3–12 (≤ 68ch), sidenotes in cols 13–16. Ends with the **end figure** (small, seeded from the slug) and its readout, then, after `--space-7`, the next article | Footnotes, no sidenotes (§5) | Footnotes, no sidenotes (§5) |
| **About** | Text cols 1–8. Sections: Approach, Security thinking (D-010), How the figures are made. The **`callum-grey` figure** (the Home hero's figure: it is the owner's) sits in cols 10–16 **beside "How the figures are made"**, its top aligned to that `h2`; the right column above it stays empty. Ends with "Next: Experience" | Text; the figure follows the "How the figures are made" `h2`, before its text | As tablet, figure full-bleed |
| **Experience** | **Sequence figure** in col 4 (§7.4) running the full height of the list; entries in cols 5–14 in reverse order. Ends with "Next: Projects" | Sequence figure as a thin rail at the left | Rail at the left, 16px wide |
| **Contact, Security, Colophon** | Single text column cols 1–10. No figure | Same | Same |
| **404** | Short message plus a small figure that **stops after its first two segments** (pen lifted early), with links to the main sections | Same | Same |

## 7. Figures
### 7.1 Kinds and sizes
| Kind | Lattice (columns × rows) | Aspect | Seed | Where |
|---|---|---|---|---|
| Hero | 16 × 9 | 17:10 | `callum-grey` | Home opening, About, Open Graph image |
| Detail | 12 × 8 | 13:9 | item slug | Project detail |
| Row | 12 × 8 | 13:9 | item slug | Projects and Tools rows, Home project rows, Next project; height **176px** from 1024px, **128px** at 768–1023px (beside the copy), full content width below 768px |
| End | 12 × 8 | 13:9 | article slug | End of an article; width 240px |
| Sequence | 1 × n (vertical) | — | none (derived from data) | Experience |

The aspect is (C + 1):(R + 1), because the viewBox has a half-cell margin on every side. **One canonical figure per seed and kind** (D-024). A figure **scales** with its box; it is never re-plotted for a viewport. The same project must look the same on a phone and a desktop.

### 7.2 Route grammar (normative; tested)
Definitions:
- **Lattice:** C × R cells; points have integer coordinates in [0, C] × [0, R].
- **Run:** a maximal straight move in one of the 8 directions. Its length L is counted in lattice steps.
- **Segment** (in the readout) is a run, so collinear steps are merged before counting.
- **Route length:** the sum of run lengths, with diagonal steps counting √2.

Every published figure must satisfy all of these:

| # | Rule | Value |
|---|---|---|
| R1 | **Frame margin:** every point lies inside [1, C−1] × [1, R−1] | 1 cell clear on all sides |
| R2 | **Turns:** consecutive runs differ by 45° or 90° only. Every diagonal run is preceded and followed by an orthogonal run | No diagonal-to-diagonal joins, 135° turns or 180° reversals |
| R3 | **Diagonal vocabulary:** a diagonal run is either a *chamfer* (L = 1) or the single *cut* (L ≥ 3) | At most one cut per figure; L = 2 diagonals are forbidden |
| R4 | **Diagonal budget** | Diagonal length ≤ 30% of route length |
| R5 | **Orthogonal run length** | 2 ≤ L ≤ ⌊0.75 C⌋ (horizontal), 2 ≤ L ≤ ⌊0.75 R⌋ (vertical) |
| R6 | **Run count** | Detail, row and end: 5–11. Hero: 7–13 |
| R7 | **Clearance:** non-adjacent runs share no lattice point and never cross (including diagonal crossings at half-cells); adjacent runs share only their joint | No self-contact |
| R8 | **Ends:** the first and last runs are orthogonal; the last run has L ≥ 2; start and end are ≥ 0.4 C apart (Euclidean) | The route reads as a journey with a settled finish |
| R9 | **Balance:** the bounding box spans ≥ 60% of the inner width and ≥ 50% of the inner height; the length-weighted centroid lies in [0.3 C, 0.7 C] × [0.3 R, 0.7 R] | Fills the frame, sits centred |
| R10 | **Density** | Route length between 1.2 (C + R) and 2.2 (C + R) |

**Generation:**
- FNV-1a over the seed's UTF-16 code units feeds Mulberry32 (as in the prototype).
- Each attempt builds a route step by step, considering only moves that keep R1, R3, R5 and R7. It then validates the whole route against R1–R10.
- The first valid attempt wins. Allow up to 400 attempts. If none is valid, retry with the seed `{seed}~1`, then `~2`, up to `~8`.
- If that still fails, **the build fails.** An unvalidated figure never ships.
- The readout shows the **effective** seed (including any `~n`).

A reference implementation of these rules (P01, scratch Python) passed **2,006 of 2,006** seeds at both 12 × 8 and 16 × 9, with a median of 4 attempts. A sample rendering is in `docs/brand/figures/route-grammar-sample.png`; it is illustrative, because a different PRNG gives different routes.

### 7.3 Drawing
- **Route:** `--ink`, 1.5px, `vector-effect: non-scaling-stroke`, miter joins, butt caps.
- **Pen-down and pen-up dots:** filled circles, r = 3px (non-scaling), in `--ink`.
- **Lattice ticks:** `--lattice`. At every scale, draw each fourth point on both axes as a 7 × 7px cross with 1px strokes. Draw the other points as dots 2px in diameter. Lattice ticks appear only within figures.
- **Detail size:** from 768px up, cap the drawing height at `min(52svh, 600px)`, so the project title is in the first viewport at 1280×800. Preserve its canonical path and aspect ratio.
- **No other marks.** No arrows, labels on the drawing, colour fills or component symbols.
- **One exception: the About construction view** (D-034; `docs/brand/f11b-construction.md`). Only the `callum-grey` figure on About is drawn as a working drawing, always on. Every other figure, including the same figure on Home, follows the rules above unchanged. Like every figure, it stays within the text column at every width. It adds only these marks:
  - **Run joints:** a 5 × 5px open square at each vertex where one run ends and the next begins, in `--figure`, 1px, non-scaling.
  - **Run numbers** `1`…`n` beside every run, in Martian `--size-data`, `--ink-2`. They number chamfers too. Every run is numbered from 768px up, with at least 4px clearance from the route, other labels and lattice ticks. Below 768px they are hidden.
  - **"pen down" and "pen up"** beside the existing dots, in Hanken `--size-small`, `--ink-2`, at every width from 320px. Where one line doesn't fit beside its dot, the label stacks ("pen" / "down"), right- or left-aligned to the dot. Only with enlarged text, where even the stacked label can't be placed with 4px clearance, it is omitted; the list still gives the start and end.
  - **The frame:** a 1px rectangle in `--figure` at the lattice edge, so the one-cell gap to the route shows the R1 margin.
  - **A construction readout** on the same rule, under the normal readout, in two deliberate lines (§7.5): `attempt a of 400 · bounding box w × h` / `n runs: s straight, c chamfers, k cuts`. Where the column can't fit the second line, it uses the narrow form: four lines, `attempt a of 400` / `bounding box w × h` / `n runs:` / `s straight, c chamfers, k cuts`. In that form no line ends in a separator and no phrase is split.

  **Rules for the exception:**
  - It adds no new colours, fills or arrows, and the route in `--ink` stays the dominant mark.
  - The marks are `aria-hidden`. The visible list "How this figure was built" carries the same facts in words.
  - All values come from `explainPlot()` at build time.
  - Nothing animates. The marks appear once plotting settles, or at first paint with reduced motion.
- **Accessibility:** inline SVG with `role="img"` and `aria-label="Plotted figure generated from the name {title}"`.

### 7.4 Sequence figure (Experience)
- A single vertical route in `--ink` with a pen-down dot (r = 4px) at each entry, aligned to that entry's title baseline.
- On desktop, place the rail in column 4, one gutter plus 12px before the entry text. Between entries, step one 12px cell to the right and back with 45° chamfers; the step's vertical centre lies on the separator rule **between** the two entries (±2px), never beside an entry's content. Below desktop, use the narrow left rail with a 6px step.
- Entries take their content height with a constant `--row-gap`; the rail joins the dots, so segment lengths follow the content and imply no duration. The rail is never scaled to dates.
- Dots are `--figure` when an entry is a placeholder and `--ink` when verified.

### 7.5 Readout
- Format: `seed {effectiveSeed} · {segments} segments · length {length.toFixed(1)} u`, set in mono `--size-data`, `--ink-2`.
- Placed below the figure on a 1px `--rule` line, starting at the figure's left edge. **The rule measures what it annotates:** its width is `max(figure width, readout text width)`, never the column width.
- Each of the three items is `white-space: nowrap`. The readout is one line when its column fits it. Otherwise, at any width, it uses the deliberate two-line form: the seed, then "n segments · length". It never leaves a lone item on a line.
- **Row figures always use the two-line form**, at every width, so the rule measures the drawing and reads as its dimension line. One line remains for the hero, detail, end and About figures when their column fits.
- **Enlarged text (WCAG 1.4.4 and 1.4.10):** when a single item is wider than its column, it may wrap inside itself, but only after a comma or between number–unit groups. `13 segments`, `51.8 u`, `11 × 7` and `1 of 400` are joined with no-break spaces. That is the only case where `nowrap` yields.
- **Narrow form:** a separator `·` never ends a line. When the column can't fit `n segments · length l u`, the two measures stack with the separator hidden, as in the construction readout. Use a container query in `rem` (about 15rem, which fits the longest measure in Martian at `--size-data`), so the narrow form also follows text size. Not `ch`, which would resolve against the container's Hanken font.

### 7.6 Plotting motion
- Applies to Home, Project detail and About only. Row, end and sequence figures are always static.
- `stroke-dashoffset` animates from the full length to 0 over `--dur-plot` with `--ease-plot`.
- The stroke is `--accent` while drawing, then cross-fades to `--ink` over `--dur-settle`. The pen-down dot shows first and the pen-up dot last.
- It starts when the figure is ≥ 50% visible, once per page per session (`sessionStorage`).
- It must hold 60fps at 4× CPU throttle.
- Reduced motion: the figure renders complete at once (§3.4).

## 8. Accessibility rules (WCAG 2.2 AA minimum)
- Semantic HTML first. One `h1` per page, with no skipped heading levels.
- Skip link. Landmarks: `header`, `nav`, `main`, `footer`.
- Visible focus everywhere (§5). Focus is never obscured by sticky elements (the header is not sticky). The keyboard order follows the visual order.
- **Hit areas ≥ 44×44px** (D-029). Spacing between adjacent targets ≥ 8px.
- Text contrast ≥ 4.5:1; meaningful UI and large text ≥ 3:1. Decorative tokens (`--lattice`, `--rule`) never carry meaning.
- Motion as §3.4; nothing flashes.
- Content reflows at 320px and at 200% text with no horizontal scroll (except inside code blocks).
- Forms: visible labels, specific errors in text, `aria-describedby`, focus on the first error, never block paste.
- Theme is applied before first paint (no flash), and both themes pass every rule.
- Test gate: axe with no violations on every route in both themes at 390 and 1280px; a keyboard walk of Home and the mobile menu; reduced-motion and 200% checks. P04 verifies.

## 9. Copy and voice
- First person, plain British English, short declarative sentences, specific nouns, active verbs. It should read like an engineer explaining a decision to a respected colleague (`brand/positioning.md`).
- Sentence case everywhere. Controls say what they do ("Decode token", "Copy result", "Use the sample token"), never "Submit" or "Learn more".
- No hype words (passionate, cutting-edge, world-class, leverage, revolutionary). No security theatre (military-grade, unhackable, bulletproof).
- **Security, explicitly but plainly (D-010):** About has a "Security thinking" section; Experience highlights security-relevant work where verified; every tool states "Runs entirely in your browser. Nothing is sent or stored." plus its limitations.
- Errors say what is wrong and how to fix it, without apologising. Empty states invite the next action.
- Typography of copy: curly quotes, `…`, en dashes in ranges, non-breaking spaces in units.
- **Never invent.** Unverified content stays `[PLACEHOLDER: …]` (content fixture) until the owner approves it (Gate B).

## 10. Never
- Cards, bento, pills and badges, shadows, gradients, glow, glass, blur.
- Terminal or hacker cosplay: green on black, scanlines, typed-out text, code rain.
- Circuit-board, network, globe, padlock, shield or key imagery.
- Background grids or lattices outside a figure.
- Mono for non-data. All caps. Eyebrows. Decorative numbering. `→` appended to links.
- Random (non-deterministic) figures. Figures that break §7.2. A figure on a tool page.
- Stock photos, AI-generated images or a portrait (D-020).
- Third-party scripts, trackers, web fonts from a CDN.

## 11. Review checklist
- P02 self-checks against §3–§10 and `brand/cycle-02-brief.md` acceptance criteria.
- P04 reviews against this file, the Vercel Web Interface Guidelines snapshot (`vercel-labs/web-interface-guidelines@434b7f91364665f2f733b310ec54809bf8f37937`, SHA-256 `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`) and axe.
- P01 critiques rendered screenshots at 360, 768, 1280 and 1600px in both themes, plus a 24-seed figure contact sheet.
