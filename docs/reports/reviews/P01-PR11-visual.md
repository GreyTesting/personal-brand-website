# PR #11 visual gate: P01 (Creative Director)

PR: https://github.com/GreyTesting/personal-brand-website/pull/11 ("Build the Plotted site pages")
Branch `feat/plotted-pages` at `fc515b0`, built by Lathe (Codex). Reviewer: P01 (Saffron). Date: 2026-12-05.
Standard: `docs/DESIGN.md` (with D-030) and `docs/brand/cycle-02-brief.md` items B to F.

## Verdict: **CHANGES REQUIRED** (two figure-presentation fixes; four craft fixes)
This is the Plotted direction built properly. It is coherent, quiet and individual:
- no cards, glow, glass or pills;
- one bold element per page;
- placeholders are honest;
- the tools are sober.

Most of brief B to F is met and verified.

Two things still let the figure down where it matters most, the **project detail page**, and these block the PR:
1. **The lattice grows with the figure.** At full width the grid dots are larger than the pen dots and heavier than the line, so the drawing reads as a dot grid.
2. **The detail figure fills the first screen.** At 1280px it is 798px tall, and the title starts below an 800px viewport.

Both come from my own spec: DESIGN.md §7.3 sets tick sizes in cell units, and §6 sets "full width". I will amend DESIGN.md (see "Spec follow-ups"). The four craft items are small CSS changes.

## Method
- **Build.** I made a throwaway worktree at `origin/feat/plotted-pages` (`fc515b0`), ran `npm ci` and `npm run build` (static export; the CSP post-build step ran on 22 HTML files), and served it with `PORT=4410 npm start`. I didn't edit the branch, and I have since removed the worktree.
- **Screenshots.** Playwright (project-scoped Chromium) captured full-page shots of **14 routes × 360, 768 and 1280px × dark and light = 84 screenshots**. Theme came from `localStorage` `plotted-theme` and `colorScheme`, with reduced motion so every figure is complete. I composed sheets and **viewed every page** before judging.
- **Measurements, from the DOM:**
  - Figure boxes, the order of the `h1` and the figure, and horizontal overflow.
  - Breadcrumb and all hit areas at 360px.
  - Header nav label positions.
  - Computed placeholder styles.
  - `::selection`, caret and scrollbar colours, and the `theme-color` meta tags.
  - Cross-origin requests on 5 pages.
- **Assets.** I viewed the OG image (`/opengraph-image.png`) and the 32px and 180px icons.
- **Routes:**
  - `/`, `/about`, `/experience`
  - `/projects`, `/projects/ledger-of-changes`
  - `/tools`, `/tools/token-inspector`, `/tools/text-encode`
  - `/writing`, `/writing/threat-models-for-small-teams`
  - `/contact`, `/colophon`, `/security`, and a 404 route.

## What passes
| Area | Evidence |
|---|---|
| **One canonical figure, mobile full-bleed (D1, D2)** | At 360px the Home hero and the detail figure are 360px wide at left 0, with readouts inside the margin (left 20px). `scrollWidth` equals the viewport at every width. |
| **768px name first (D3)** | Home `h1` top is at 169px; the figure top is at 429px. |
| **Row figures left-aligned (D4)** | Figure left equals readout left (0px difference) at 360, 768 and 1280px. |
| **Fact sheet (C)** | A margin `dl` in columns 12–16. The first line visually sits on the title's first baseline at 1280px. P04 owns the ±2px measurement. Below 1024px it follows the summary. |
| **Motif placement (B)** | About: `callum-grey` figure with Approach, Security thinking, and How the figures are made. Experience: sequence rail. Article: end figure. Tools index: 3 row figures. Tool pages: none. Writing index: none. Contact, Security and Colophon: none. 404: figure stops after 2 segments, and the readout truthfully says "2 segments · length 4.0 u". |
| **Craft (E)** | Curly quotes throughout. En dashes in date ranges. Readouts two-line below 480px. The contact block is an `h2` sentence plus a separate "Contact details" link. Breadcrumbs are 44px tall. **0 targets under 44 × 44 at 360px** on the detail page. Profile placeholders are plain text, with no `href="#"`. |
| **Placeholders** | Bracketed, unchanged. 22 of 22 on the detail page have no text decoration and no border. Links that contain a placeholder lose their underline (`a:has([data-placeholder])`). |
| **Browser surfaces** | `theme-color` is `#1a1c1f` (dark) and `#edeeec` (light), media-switched and updated by the theme control. `::selection` is accent at 25%. The caret is accent. Scrollbar colours are `ui-border` on `bg`. |
| **Marks** | B3 header at 24px. B1 in the footer sign-off. `icon.svg` and `icon-32.png` have the baked-in `#1A1C1F` background. `apple-touch-icon.png` is 180px. **OG image** is 1200 × 630: name plus the `callum-grey` figure. Calm and on-brand. |
| **Copy (PR #10)** | About "Security thinking" and "How the figures are made", and the Colophon "Figures" paragraph, are rendered verbatim, with the personal parts still `[PLACEHOLDER: …]`. The About security paragraph is **true of this build**: 0 cross-origin requests on Home, About, Token inspector, an article and the Colophon. Fonts are same-origin. No invented claims anywhere I read. |
| **Type and space** | Hanken and Martian are used as specified: mono only in readouts, code and tool output; dates are in Hanken. The scale, measure and section rhythm match §3. Dark and light are equally finished. |

## Required changes (ranked)
1. **Lattice ticks must be a fixed size at every figure size (blocking).**
   - **Problem:** ticks are drawn as `circle r="0.047"` in cell units inside a pattern, so they scale with the figure.
     - Detail figure at 1280px (88.6px per cell): **dot radius ≈ 4.2px**, larger than the pen-down and pen-up dots (3px) and heavier than the 1.5px route. Start and end dots can't be told from the lattice, and the drawing reads as a dot grid (`pr11/1-detail-1280-light-lattice.png`).
     - The tick crosses use `non-scaling-stroke` and are fine. Only the dots scale.
   - **Fix:** draw lattice dots at a constant on-screen size:
     - dot diameter 2px;
     - cross arms 3px each side, 1px stroke;
     - for example, zero-length `path` segments with `stroke-linecap: round`, `stroke-width: 2px` and `vector-effect: non-scaling-stroke`, as the pen dots already are.
   - **Acceptance:** at 360, 768 and 1280px, lattice dots render at 2 ± 0.5px and pen dots at 6px diameter, on Home, About, Project detail, rows and the end figure.

2. **Cap the project detail figure's height (blocking).**
   - **Problem:** at 1280 × 800 the figure is 1152 × 798, and the `h1` starts at y = 1015. The page opens on an empty grid with no title. It works at 360px (249px tall) and is borderline at 768px (479px).
   - **Fix:** keep the aspect ratio, and size the figure by height: `height: min(62svh, 640px)`. Width follows, and the figure stays left-aligned to column 1. The readout rule keeps the full content width. Mobile full-bleed stays as it is, because there the width limit governs.
   - **Acceptance:** at 1280 × 800 and 1440 × 900, the `h1` top is inside the first viewport.

3. **Even out the gaps between header and footer nav labels.**
   - **Problem:** short labels ("About", "Tools") get `min-width: 44px` with left-aligned text, so the visible gaps between words vary from 25 to 36px. That's measured in the header; the footer shows the same.
   - **Fix:** centre each label in its hit box, or set equal `padding-inline` and a fixed gap measured between the text.
   - **Acceptance:** text-to-text gaps are equal, ±1px.

4. **Stop inline links in prose from opening up the line spacing.**
   - **Problem:** in the About "Security thinking" paragraph, the line with the "Security" link sits visibly further from the line above (`pr11/4-about-1280-dark.png`).
   - **Fix:** keep prose links `display: inline`. Enlarge the hit area with vertical padding on the inline box (it doesn't affect line layout) or with a positioned `::after`, not with `min-height` or `inline-block`.
   - **Acceptance:** line pitch is constant through any paragraph that contains a link.

5. **Experience rail placement and step.**
   - **Problem (`pr11/3-experience-1280-dark.png`):**
     - At ≥ 1024px the rail sits in column 1 with the entries in column 5, leaving about 290px of dead gutter.
     - The step between entries is about 6px wide, so it reads as a kink or brace, not a plotted chamfer.
   - **Fix:**
     - Place the rail in column 4, so it ends one gutter before the entry text.
     - Make the step one lattice cell (12px) right and back, with true 45° chamfers (§7.4).
     - Keep mobile as it is.
   - **Acceptance:** the rail-to-text gap equals `--gutter` plus 1 cell, and the step's diagonals are at 45°.

6. **Footer wrapping below 768px.**
   - **Problem:** the footer nav wraps and leaves "Contact" alone on a line, and the secondary links leave "[PLACEHOLDER: LinkedIn]" alone (`pr11/5-home-360-dark-top-and-footer.png`).
   - **Fix:** below 768px, set both groups as a 2-column grid. The primary nav then takes 3 rows, and Security, Colophon and the profiles take 2.
   - **Acceptance:** no orphaned item at 320, 360 and 390px.

## Non-blocking (follow-up is fine)
7. **Article:** add `--space-7` above "Next article". It currently sits tight under the end-figure readout.
8. **`apple-touch-icon.png`:** the glyph is inset only about 20 of 180px, so iOS corner masking can nick the outer corners. Inset it to at least 28px.
9. **`og:image` URL:** it is `https://example.com/opengraph-image.png`. It must be the production origin before launch. This is P03's item, tied to the domain decision (D-021).
10. **Home "Tools" preview:** the two grey code panels (Header, Payload) are the most "feature demo" moment on an otherwise editorial home page. Consider the decoded claims as a short `dl` (alg, typ, sub, exp) in Hanken and Martian with no panels. Optional; it meets the spec as built.
11. **Row readout rule:** on desktop the rule spans the whole column while the figure is 139px wide. It is acceptable. Optionally, end the rule at `max(figure width, readout width)`.

## Item 4 of the task: `minRuns 6` and the long-cut cap
**Decision: not at all.** After D-030, five-run figures are about 5% of seeds, and none of the 9 real seeds is a hairpin. The long cut now always sits between straight runs and looks deliberate (`text-hasher`, `token-inspector`).

Each change would re-plot every figure and re-open the fixture review for no visible gain. Remove both from Lathe's backlog. I will revisit only if a real (owner-supplied) slug produces a plain or wedge figure; that would be a seed-level review, not a rule change.

## Spec follow-ups (mine)
I will amend DESIGN.md in a small docs PR once M00 agrees, or Lathe may fold them into #11:
- **§7.3:** lattice ticks are a fixed on-screen size (dot 2px, cross 7px), not cell units.
- **§6 Project detail:** "figure height `min(62svh, 640px)` on desktop; full-bleed below 768px".
- **§7.4:** the sequence rail sits in column 4 on desktop, and the step is one 12px cell with 45° chamfers.

## Evidence (`docs/reports/reviews/pr11/`, no metadata: IHDR, IDAT and IEND only)
1. `1-detail-1280-light-lattice.png`: project detail first screen at 1280px. Scaled lattice dots, and the title below the fold.
2. `2-home-1280-dark.png`: Home at 1280px. Hero, project rows with left-aligned figures, uneven nav gaps.
3. `3-experience-1280-dark.png`: the sequence rail's dead gutter and the small step.
4. `4-about-1280-dark.png`: About with the PR #10 copy, the `callum-grey` figure, and the line-spacing jump at the inline link.
5. `5-home-360-dark-top-and-footer.png`: mobile full-bleed hero with the two-line readout, and the footer wrapping.
6. `6-og-image-and-icons.png`: OG image 1200 × 630, `icon-32.png` (enlarged) and `apple-touch-icon.png` on a light tab strip.

## Re-check: `64fc15d` (2026-12-05)

**Verdict: PASS.** Both blocking items and the four craft items are fixed and measured. The DESIGN.md wording is correct. The instanced fonts render correctly. One small spacing follow-up remains (below).

**Method:**
- A new throwaway worktree at `origin/feat/plotted-pages` (`64fc15d`), with `npm ci`, `npm run build` and `PORT=4411 npm start`.
- My own Playwright renders of Home, About, Experience, Project detail, Article, Tools and Colophon at 360, 768 and 1280px in both themes (42 screenshots), viewed.
- DOM measurements as in the first review.
- Lathe's "before" captures were not used. Worktree and server removed afterwards.

| # | Item | Result |
|---|---|---|
| 1 | Lattice ticks a fixed size | **Fixed.** Lattice dots are zero-length paths with a 2px round cap and `non-scaling-stroke`. That holds at every scale measured (10.7 to 55.1px per cell) on Home, About, Project detail and the end figure, at 360, 768 and 1280px. The pen dots now read clearly above the lattice. |
| 2 | Detail figure height | **Fixed.** At 1280 × 800 the figure is 716 × 496, left-aligned at column 1, and the `h1` spans y 693–795, inside the viewport. At 1440 × 900 it is 806 × 558 and the `h1` spans 755–806. 768px and 360px (full-bleed, 360 × 249) are unchanged, with no horizontal scroll. |
| 3 | Nav gaps | **Fixed.** Text-to-text gaps are 42px each (header and footer) at 1280px and 31px each at 768px. Hit areas are ≥ 44px. |
| 4 | Prose links and line pitch | **Fixed.** Links are `display: inline` with a 44px `::after` hit area. Line bottoms in the About security paragraph are 812, 841, 870, 899 and 927, a constant pitch (±1px rounding). |
| 5 | Experience rail | **Fixed.** At 1280px the rail is in column 4, 28px (gutter plus 12px) before the entry text. The steps are `l12 12 v4 l-12 12`, true 45° chamfers. Below desktop: a narrow rail with a 6px step, as specified. Dots still sit on the title baselines. |
| 6 | Mobile footer | **Fixed.** Both groups are 2-column grids at 320, 360 and 390px, with no orphaned item. At 360px "[PLACEHOLDER: LinkedIn]" wraps within its cell. That affects the placeholder text only; "LinkedIn" itself will fit. |
| 8 | `apple-touch-icon.png` inset | **Fixed** (file updated, 180px, glyph inset increased). |
| 7 | Space above "Next article" | **Not fixed as specified.** `.article-body > .article-next` has `margin-block-start: var(--space-3)`, which is 12px between the readout and the heading, and it still looks cramped. **Follow-up (non-blocking):** use `var(--space-7)` (48px). |

**DESIGN.md wording:**
- §6: footer groups in 2 columns below 768px; lattice sizes fixed at every breakpoint; detail-figure placement.
- §7.3: lattice crosses 7 × 7px with 1px strokes and 2px dots at every scale; detail height `min(62svh, 640px)` from 768px up, with the canonical path and aspect preserved.
- §7.4: rail in column 4, one gutter plus 12px before the text, a 12px step with 45° chamfers, and a 6px step below desktop.

All of this matches my required changes and the code. **Approved as written.**

**Fonts:**
- Instanced Hanken (400–600) and Martian (400, 87.5% width) load and are used: `document.fonts` shows both `loaded`, and the computed `h1` weight is 600.
- Display, headings, body and the readouts look as before in both themes. Weight, width and spacing are unchanged to the eye, and the readouts are not wider or heavier.
- DESIGN.md §3.2 now says Hanken uses `font-display: optional`. On a slow first visit the page can therefore stay in the metric-matched Arial fallback, which is a deliberate performance trade. P04 should confirm that the fallback metrics hold the layout.

**Optional, non-blocking:**
- At row size (10.7px per cell), the fixed 2px lattice dots read slightly busy. If it bothers anyone at Gate B, use a 1.5px dot for the `row` kind only. No change requested now.

**Evidence:**
- `pr11/7-recheck-detail-light-and-experience-1280.png`: detail first screen at 1280 × 800 (fixed lattice, height cap, title visible) and the Experience rail.
- `pr11/8-recheck-home-about-type-360-768-1280.png`: Home at 1280 (dark) and 360 (light), and About at 768. Instanced type and fixed lattice.
