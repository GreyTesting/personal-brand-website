⚠️ DEGRADED: single-context (delegated read-only run; no Impeccable detector or launcher by policy; no sub-agents)

# Cycle 03 closing critique (C1 Kestrel)

**Build:** `main` at `e1f973f` (PRs #14, #15, #17, #19, #20, #21), served at http://127.0.0.1:4300. **Date:** 2026-12-05.
**Baseline:** my Cycle 02.5 critique (`docs/reports/cycle-02-5/creative-critique.md`). **Not reviewed:** F11b, which is an owner decision.

## Method
- **Playwright** (the repo's pinned copy) captured 16 routes at 360, 768, 1280 and 1440 px in both themes: 128 full-page captures.
  - 0 captures have horizontal overflow, and `document.getAnimations()` is 0 under reduced motion on all of them.
- **Scripts:**
  - `shoot.mjs` (captures);
  - `measure.mjs` (one check per finding, output in `measure.json`);
  - `extra.mjs` (lattice baseline, transition, motion with reduced motion off).
- **Portals:** "Site · Desktop" for the readout-to-title gap; the mobile menu checked at 390×845.
- **Evidence:** all of it is in `/tmp/c03-critique.x30DVe/`, outside the repo. Six metadata-free PNGs are in `docs/reports/cycle-03/critique/`, cited as `c3/NN`.
- **Skills:**
  - `impeccable` (critique rubric and audit) and `frontend-design` were applied from the instructions loaded in this session.
  - `review-animations` was applied by reading `SKILL.md` and `STANDARDS.md`, because the Skill tool cannot load it. Its verdict is under F2 and N1.

## 1. Cycle 02.5 findings: status
**Summary:** 17 resolved, 1 partly resolved (F7), 0 unresolved.

| F | Was | Status | Evidence |
|---|---|---|---|
| F1 Row figures under-scaled | High | **Resolved** | Row figures are 254×176 at 1024, 1280 and 1440 px, and 185×128 beside the copy at 768 px (figure top = title top + 6 px). At 360 px they are 320×222 and unchanged. The `d` attribute is identical at every width. On `/`, `/projects/`, `/tools/` and "Next project" (`measure.json` F1; `c3/01`, `c3/02`) |
| F2 Plot erases and redraws | High | **Resolved** | 844×390 Home, scrolled after 3 s: `dashoffset` 0 and 0 animations. The figure stays complete and never un-draws. **But see N1** |
| F3 Sidenote detached and duplicated | High | **Resolved** | At 1280 px the aside's top is 813 and the reference's is 822. The footnote is `display: none`. Below 1024 px only the footnote shows, and the reference's `href` targets it |
| F4 Unremarked `alg: none` | High | **Resolved** | The sample shows "Unsecured." then "Expired.", label colour `--error`. The standing lines are as specified, including "Don’t paste production tokens…". The Home preview carries the same notes (`c3/06`). **See N2 for the Home preview** |
| F5 Template composition | Medium | **Resolved (a and c)** | Name baseline against the nearest hero lattice row: Δ −0.1, −0.3 and −0.3 px at 1024, 1280 and 1440 px. The contact `h2` is 21.76 px at weight 500 (`--size-lede`). F5b and F5d were rejected by P01, which is noted and not reopened |
| F6 Detail first screen | Medium | **Resolved** | The breadcrumb comes before the figure in both DOM and visual order. `h1` bottom: 739 and 790 px of 800 (1280×800); 744 and 795 px of 900 (1440×900); within 768×1024 (`c3/04`). **See N4** |
| F7 Placeholders hide states | Medium | **Partly resolved** | The synthetic fixture exists, is guarded and is absent from `out/`: `grep -rl Synthetic out` finds 0 files, and P04 confirmed with mutation tests. P01 reviewed lengths and wrapping. Row hover, active and focus are **not** shown in any review I could find (`P01-PR15-visual.md`). In the default export, hover is still suppressed on placeholder rows (`rows.css:101`) |
| F8 Rail chamfer mid-entry | Medium | **Resolved** | Step midpoint against the separator at 1280 px: 302.8 against 303, and 577.8 against 578. At 768 and 360 px it is likewise within 1 px (`c3/05`) |
| F9 Tools repetition and phantom row | Medium | **Resolved** | The privacy sentence appears once. There are two rows, both linking to existing tools; the hasher row is gone |
| F10 Readout rule overrun | Medium | **Resolved per spec** | Row, end, 404 and About rules equal `max(figure, text)` within 1 px. The 768 px row readout uses the two-line form. **See N3 and N5** |
| F11a About figure beside method | Medium | **Resolved** | Figure top 1114 equals `h2` top 1114 at 1280 px. **See N1** |
| F12 Mobile menu | Low | **Resolved** | "Close" is `--ink` (#e6e4df). Security and Colophon are 44 px tall and the 3 theme radios are present. 0 animations; `overscroll-behavior: contain` |
| F13 Missing index intros | Low | **Resolved** | `/projects/` and `/writing/` each have an intro `p` directly after the `h1` |
| F14 Lowercase types | Low | **Resolved** | "Software" and "System" |
| F15 Inline code size | Low | **Resolved** | 16.2 px in 18 px body text (0.9em) |
| F16 Bare end links | Low | **Resolved** | "Next: Experience" and "Next: Projects" |
| F17 Intrinsic-size jump | Low | **Resolved** | Home sections have `content-visibility: visible` |
| F18 Hover easing | Low | **Resolved** | `color 0.1s ease` |

## 2. Overall: is Plotted more distinctive?
**Yes, clearly, on the pages that list work. Not yet on the pages that carry the person.**

**Where it has improved:**
- **Lists and Home.** Apply the stock-image test from the Cycle 03 brief: swap every figure for a stock image. Home, Projects, Tools and "Next project" would now collapse (`c3/01`, `c3/02`). At 176 px the row figures are legible drawings, not icons.
- **Tablet.** Placing the figure beside the copy at 768 px gives the best list composition on the site.
- **Home opening.** The name sits on the hero lattice (Δ ≤ 0.3 px). It is a quiet, exact move, but only an attentive reader will notice it.
- **Security through behaviour.** The Token inspector notes are the biggest gain in individuality this cycle. The tool now reasons about trust in plain words, which no template portfolio does (`c3/06`).

**Where it still reads as the generic editorial portfolio** (`frontend-design`: the hairline-rule, sentence-list default; still mandated, so not counted as a finding):
- **Writing index, Contact, Security, Colophon.** Pure type and rules.
- **About's first screen.** No figure now (N1).
- **Experience.** A thin rail beside a résumé list (`c3/05`).

The owner's personality is still entirely in placeholders. Until real copy lands, those pages can be judged only on type and space, and the type (Hanken 600 everywhere) is competent but neutral.

**Impeccable score: 26/32 (81%, Good), up from 24/32.** Heuristics 7 and 10 remain n/a.

| # | Heuristic | 02.5 → 03 | Reason |
|---|---|---|---|
| 1 | Visibility of status | 3 → 3 | The notes add status, but About's plotting moment is lost (N1) |
| 2 | Match to the real world | 3 → 3 | Plain copy throughout |
| 3 | User control | 3 → 3 | No change |
| 4 | Consistency | 3 → 3 | Row scale is now consistent, but the detail readout rule breaks the §7.5 rule (N3) |
| 5 | Error prevention | 3 → **4** | "Don’t paste production tokens…" up front, and the sample now teaches |
| 6 | Recognition over recall | 3 → **4** | Breadcrumb first, title in the first screen, labelled "Next:" links, menu with secondary links and theme |
| 8 | Aesthetic and minimalist design | 3 → 3 | Gains on lists are offset by the Home notes block (N2) and About's empty first screen |
| 9 | Error recovery | 3 → 3 | No change; it was already specific |

## 3. New issues introduced by Cycle 03, ranked
Counts: High 0 · Medium 2 · Low 4.

### N1 · Medium · About lost its figure from the first screen and, in practice, its plotting moment
- **Cause:** F11a and the F2 fix interact.
- **Evidence:** At 1280×800 the About figure's top is at 1114 px, below the fold (`c3/03`). With reduced motion off, a reader who stays more than 2.5 s and then scrolls finds the figure already complete: 0 animations, `dashoffset` 0 (`extra.mjs`, "about-1280-late"). The same happens to the Home hero in landscape on phones.
  - DESIGN §7.6 lists About as a plotting page, but the moment now happens almost only for readers who scroll within 2.5 s.
  - The first About screen is text-only, which is the most generic screen on the site.
- **Note:** I recommended F11a. The interaction with the failsafe is my miss as much as anyone's.
- **Recommendation:** Apply the failsafe only to figures that are in the viewport at load. Figures below the fold stay pending and plot on intersection, or render complete if `IntersectionObserver` is missing. This keeps F2 fixed, because a figure is never shown and then erased.
  - review-animations: the plot is "rare / first-time", so it is justified, and it should happen where the reader actually meets the figure.

### N2 · Medium · The Home Tools preview now reads as a warning panel
- **Evidence:** `c3/01`, `c3/02`. On Home, the preview leads with "Notes": two `--error` labels and about four lines of body text. This is the only red on Home, and it outweighs the tool's own one-line description and link in the left column.
- **Problem:** The notes are right in the tool (F4). On Home, a recruiter scanning the portfolio meets "Unsecured… Expired." in red as the loudest element after the hero. Accent-as-ink restraint is broken by the error colour.
- **Recommendation:** On Home, show the notes as labels only, with one short line each ("Unsecured: `alg` is `none`. Expired."), set in `--ink-2`, with the full wording on the tool page. Keep the header and payload panels. P01 decides; **Minor**.

### N3 · Low · The project-detail readout rule still spans the column
- **Evidence:** At 1280 px the rule is 1152 px against a 728 px figure; at 1440 px it is 1280 against 728 (`measure.json` F10; `c3/04`).
- **Problem:** This contradicts §7.5 ("never the column width"). DESIGN §6 Project detail still says "The readout spans the content width", so DESIGN contradicts itself.
- **Recommendation:** P01 reconciles §6 with §7.5. Then make the rule `max(figure, text)` like every other figure. **Minor**.

### N4 · Low · On project detail, the readout now touches the title
- **Evidence:** The gap from the readout's bottom to the `h1` top is 16 px (Desktop portal, `/projects/paper-trail/`). Body sections are separated by 48–64 px.
- **Problem:** With the breadcrumb moved up, the readout reads as a caption of the title rather than of the figure.
- **Recommendation:** Put at least `--space-7` between the readout and the title block. Check it against the F6 first-screen criterion at 1280×800: the `h1` bottom is 739–790 px, so about 10 px of headroom remains for 70-character titles. Pair it with a slightly lower cap if needed. **Minor**.

### N5 · Low · Row readout rules outrun their figures by 50–70% on desktop
- **Evidence:** Rules are 380–431 px under 254 px figures (`c3/01`).
- **Problem:** This is within the spec, since the rule equals `max(figure, text)`. But the rule now measures the text, not the drawing, and real slugs will be longer.
- **Recommendation:** Below row figures, always use the two-line readout. The rule then equals the figure width, and the readout reads like a drawing's dimension line, as B-3 intended. **Minor**.

### N6 · Low · The below-the-fold readout swaps its typeface as the reader arrives
- **Evidence:** In `c3/03` the About readout renders in the fallback monospace. Martian Mono loads only when a `.data` element intersects the viewport, and F11a moved this one below the fold.
- **Problem:** The swap now happens exactly when the reader looks at it.
- **Recommendation:** Start the low-priority font fetch on `load` instead of on intersection. **Minor**. This is in P03/P04's performance lane.

## 4. Recommendations for Cycle 04 (at most 5)
1. **Fix N1: plot where the reader meets the figure.** Apply the failsafe only to figures in the viewport at load; About and other below-fold figures plot on intersection. **Minor.**
2. **Quiet the Home token preview (N2).** Show the notes as labels only, in `--ink-2`; keep the full wording in the tool. **Minor.**
3. **Give About its first screen back.** Choose one:
   - Return the `callum-grey` figure to the top of About at row or hero scale, and keep the method-side figure. That is two instances on one page, which needs P01's sign-off.
   - Or open About with the method section.
   This is **Material (owner approval)**, because it reverses the F11a layout. F11b is separate and not reviewed here.
4. **Show row states on the synthetic fixture (completes F7).** Capture hover, active and focus at 768 and 1280 px, and let P01 judge them before Gate B. **Minor.**
5. **Make the remaining figure-free pages carry the brand through type.** Writing index, Contact and Colophon could use the lattice in one exact way, for example by aligning the `h1` and index dates to a 4 px baseline derived from the lattice pitch. No new elements and no figures, but it needs a DESIGN principle. **Material (owner approval).**

## Fine, and should not change
- 176 px row figures; the 768 px side-by-side rows; the name on the lattice.
- The Token inspector's notes and standing lines, word for word.
- The F3 note model: one note visible, and it works without JavaScript.
- The Experience rail stepping on separators.
- The quieter contact close.
- The mobile menu (instant, complete).
- The F7 guard design.
