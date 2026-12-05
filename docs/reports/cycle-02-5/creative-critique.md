⚠️ DEGRADED: single-context (delegated read-only run: the Impeccable launcher and detector are absent by policy, and no sub-agents were spawned)

# Cycle 02.5 creative critique of the Plotted site

**Critic:** C1 "Kestrel", independent; did not design or build the site. **Date:** 2026-12-05. **Build:** `main` at `f518fd6`, served at http://127.0.0.1:4300.
**Scope:** All routes: `/`, `/about/`, `/experience/`, `/projects/`, two project pages, `/tools/`, both tool pages, `/writing/`, one article, `/contact/`, `/colophon/`, `/security/` and the 404 page.
**Direction:** B "Plotted" (D-018) is preserved. Every recommendation is a refinement unless it is marked **Material (owner approval)**.

## Method and evidence
- **Playwright** (the repo's pinned copy) captured 15 routes at 360, 768, 1280 and 1440 px in dark and light themes, with reduced motion on: 120 full-page screenshots plus `metrics.json`. Script: `node <evidence>/shoot.mjs <evidence>`, run from the repo root.
  - Sections using `content-visibility: auto` (`rows.css:131`) do not paint in full-page captures. So for capture only, the script switches them to `visible` through the CSSOM. The CSP blocks inline styles, which is correct.
- **Interaction and motion:** `<evidence>/interact.mjs` (Token inspector states, heading sizes) and `<evidence>/motion.mjs` (plotting timing with reduced motion off).
- **Maestri portals:**
  - "Site · Mobile" (390×845): opened and closed the mobile menu and checked focus.
  - "Site · Desktop": checked font loading on the Colophon and measured sidenote positions on the article.
- **Evidence:** `/tmp/c025-critique.Aw65E9/`, outside the repo; screenshots are named `<route>__<width>__<theme>.png`. Ten metadata-free PNGs (ancillary chunks stripped; the portal capture carried `eXIf`, now removed) are in `docs/reports/cycle-02-5/critique/` and are cited below as `crit/NN`.
- **Skill provenance:**

| Skill | How it was used | Where it shows in this report |
|---|---|---|
| `frontend-design` | Loaded with the Skill tool | Individuality, composition, generic-pattern check (tagged **FD**) |
| `impeccable` | Loaded with the Skill tool; instruction-only. Followed `reference/critique.md`, `critique-rubric.md` and `audit.md` by reading them | Heuristic scores, findings and the audit headline (tagged **IMP**) |
| `review-animations` (Emil Kowalski) | The Skill tool refused it (`disable-model-invocation`). On M00's instruction I read `SKILL.md` and `STANDARDS.md` and applied its method directly | Motion findings and verdict (tagged **RA**) |
| `web-design-guidelines` | Not used: the task did not name it, and P04 owns depth | — |

- **Impeccable deviations:** I did not spawn sub-agents for Assessment A and B, because the harness forbids unrequested agents. Its detector and launcher are deliberately absent (`.agents/skills/README.md`), so no deterministic scan ran. The persisted snapshot and the end questions are skipped (Questions skipped: delegated run).

## Verdict
Plotted is the right direction, and the figure system is the site's real asset. The route grammar produces composed, chamfered drawings, and the readouts are honest. The Colophon and About explain the generator in plain prose. That combination is rare, and it is credible to an engineer.

The weakness is that the figure is only bold where it is large. On the Home hero, About and project pages it carries the site. On every desktop and tablet list, it shrinks to a 139×96 px stamp beside a full-width hairline, and the page then reads as a well-set but generic editorial list.

Outside the figure, the layout follows the standard portfolio sequence: split hero, selected projects, tools, writing, contact call to action. Distinctiveness depends on one asset that is under-scaled on most screens.

Two defects also undercut the craft claim:
- On articles, the sidenote is detached from its reference.
- When a figure first appears below the fold, it can show complete, then erase itself and plot again.

One content choice undercuts the security claim: the Home page showcases a token with `"alg": "none"`.

**Impeccable heuristic score:** 24/32, Good. Heuristics 7 and 10 are n/a for a portfolio surface.

| # | Heuristic | Score | Note |
|---|---|---|---|
| 1 | Visibility of status | 3 | Current nav, live regions and "Copied" are good. The plot fallback confuses state (F2) |
| 2 | Match to the real world | 3 | Plain copy. Readout jargon ("u") is explained only on About and Colophon |
| 3 | User control | 3 | Esc closes the menu. Placeholder rows look inert (F7) |
| 4 | Consistency | 3 | Row title 19 px on Home and 30 px on index pages. Readout rule lengths vary (F10) |
| 5 | Error prevention | 3 | 16 KB limit stated up front; paste never blocked |
| 6 | Recognition over recall | 3 | Breadcrumbs exist, but sit below the hero figure on project pages (F6) |
| 8 | Aesthetic and minimalist design | 3 | Restrained. Privacy line repeated 4 times on Tools (F9) |
| 9 | Error recovery | 3 | "That isn’t a valid token. A token has three parts separated by dots." is specific and does not apologise |

**Counts:** Blocking 0 · High 4 · Medium 7 · Low 7, so 18 findings. Of these, 16 are Minor refinements (Cycle 03) and 2 have a Material option that needs owner approval.

## Findings, ranked

### F1 · High · Row figures are under-scaled on desktop and tablet, and the scale is inverted against mobile
- **Where:** Home "Selected projects", Projects index, Tools index, "Next project" (row figures, DESIGN §7.1).
- **Evidence:** `crit/01`, `crit/02`, `crit/03`, `crit/07`.
  - At 360 px each row figure is 320×222 px.
  - At 768 px it is 139×96 px; at 1280 and 1440 px it is still 139×96 px (`metrics.json`, firstFig on `/projects/` and `/tools/`).
  - The readout rule beneath it spans the full 495–691 px column.
- **Problem:** The "one bold thing" is largest on the smallest screen and a thumbnail on the screens where recruiters triage. Each desktop row reads as text plus a small icon, which is close to the template list the brand rejects. The empty right half of each row has no job.
- **Refinement:**
  - P01 raises the row-figure height to about 160–200 px from 1024 px up, still left-aligned at canonical aspect, so the figure is about as wide as its readout.
  - Alternatively, cap the readout rule at the figure's width.
  - At 768 px, put the figure beside the copy rather than under it as a stamp.
  - The figures still scale and are not re-plotted (D-024 holds).
- **Benefit:** Every list becomes recognisably Plotted at a glance. Project identity matches across devices.
- **Source:** FD (composition, "spend boldness in one place"), IMP (consistency, H4). **Class:** Minor refinement (DESIGN §7.1 token edit by P01).

### F2 · High · The plotting fallback can erase a finished figure and draw it again
- **Where:** Any plotting figure that starts outside the viewport (Home hero, About, project detail). `public/plotted-theme.js` (2500 ms failsafe) and `public/plotted-ui.js` `observePlot`.
- **Evidence:** `motion.mjs`, Home at 844×390 (landscape phone), hero top at 432 px:
  - At 3 s, `data-plot-pending` has been removed and the route is visible and complete.
  - Scrolled into view, 60 ms later `stroke-dashoffset` is 2313 px: erased, with the accent pen restarting (`crit/09`). It then replots over 1.2 s.
- **Problem:** The reader watches a finished drawing vanish and come back. It is the only authored motion on the site, and in this case it looks like a glitch.
  - RA standards 1 and 10: the motion is unjustified at that moment and jarring.
  - RA's own rule makes this a "Block" for motion.
- **Refinement:** Choose one fallback behaviour.
  - Option (a): when the failsafe fires, also mark the page as drawn (`sessionStorage`) and skip plotting.
  - Option (b): keep the figure hidden until intersection, with no timeout, unless the page is unsupported.
  - (a) is safer for LCP and no-JS.
- **Benefit:** The signature moment is never seen to fail.
- **Source:** RA. **Class:** Minor refinement (behaviour fix, P02/P03).

### F3 · High · The article sidenote is detached from its reference and repeated as a footnote
- **Where:** `/writing/threat-models-for-small-teams/` (DESIGN §5 Sidenote: "margin column aligned to its reference").
- **Evidence:** `crit/06`; Desktop portal measurement:
  - The aside starts at y = 503 and its reference "1" is at y = 814, 311 px apart.
  - A footnote with the same text also renders at y = 856, so desktop shows the note twice.
- **Problem:** Articles are the Read surface where sidenotes are the craft signature. Detached notes read as a layout error. Screen-reader users also hear the note twice.
- **Refinement:**
  - Anchor each aside to its reference's block in the grid, using the same row or CSS anchor positioning with a top fallback.
  - On desktop, hide the footnote from layout and the accessibility tree when the margin note is shown.
- **Benefit:** The article looks typeset rather than assembled.
- **Source:** IMP (audit, implementation integrity). **Class:** Minor refinement.

### F4 · High · The Home page's security showcase decodes an `"alg": "none"` token without comment
- **Where:** Home Tools preview and the Token inspector sample (`crit/01`, `crit/08`).
- **Problem:** `alg: none` is the textbook JWT attack. The site's most important secondary audience (security-literate peers, D-010) sees the flagship demo display it as normal. The tool honestly "decodes only", but an exhibit that says nothing reads as a blind spot, not as a choice.
- **Refinement (prefer the first):**
  - Make the tool notice it: when `alg` is `none`, show one plain line in the result, such as "This token is unsigned (`alg: none`). Never accept it." This uses existing result styling and is synthetic, so nothing is fabricated.
  - Alternatively, use a sample with a real algorithm and a dummy signature.
- **Benefit:** It turns a credibility risk into the clearest evidence of security thinking on the site: security through behaviour (D-010).
- **Source:** FD (subject-grounded content), IMP (H2). **Class:** Minor refinement (fixture or copy plus one result line). Owner or P01 should approve the wording.

### F5 · Medium · Outside the figure, the composition is the default portfolio template
- **Where:** Home order and hero; site-wide section rhythm.
- **Evidence:** `crit/01`. The order is: text left with figure right; "Selected projects"; "Tools"; "Writing"; a large contact sentence plus a link. Each section is an `h2` above a hairline above rows.
- **Problem:** Swap the figure for a stock image and the page belongs to any engineer. The type is competent but neutral. Hanken at 600 for every heading, with no interplay with the lattice, makes the type a delivery vehicle, not part of the drawing (FD: "use the type treatment itself as an active part of the design").
- **Refinement, within Plotted:**
  - Tie type to the lattice. The hero name's baseline sits on a lattice row of the hero figure, and the role line starts at a lattice column.
  - Let section rules end exactly at figure edges.
  - Give the contact block a quieter, smaller close instead of a near-display sentence.
  - No new elements.
- **Benefit:** The page reads as drawn on one sheet, which is distinctive without adding anything.
- **Source:** FD. **Class:** Minor refinement. A larger rethink of the Home order is **Material (owner approval)**.

### F6 · Medium · The project-detail first screen is mostly empty lattice, and the breadcrumb sits below it
- **Where:** `/projects/<slug>/` (`crit/04`).
- **Evidence:** At 1280×900 the figure is 806×558 px, left-aligned with about 410 px empty to the right, and the `h1` top is at 755 px. At 360×800 the `h1` top is at 478 px. The wayfinding link ("Projects") sits under the figure.
- **Problem:** A recruiter's first screen is a sparse route and no project name. Navigation that comes after the hero breaks the expected reading order (IMP H6). The 12×8 lattice often uses about half its area, so the large frame magnifies empty paper.
- **Refinement:**
  - Move the breadcrumb above the figure.
  - Reduce the detail cap to about `min(52svh, 540px)`, or use the empty right columns for the fact sheet beside the figure, so the title is in the first viewport at 1280×800.
- **Benefit:** The page answers "what is this" immediately while keeping the figure as the hero.
- **Source:** IMP (critique, H6), FD. **Class:** Minor refinement (DESIGN §6/§7.3 edit by P01).

### F7 · Medium · Placeholders are hiding the link and row states that real content will need
- **Where:** Row links (`rows.css:64`, where hover is disabled when a placeholder is present); "Next article"; footer profile links.
- **Evidence:**
  - On `crit/06`, the next-article title has no underline and no hover.
  - On `crit/01`, project rows show no affordance.
  - Bracketed `h1`s add about 15 characters, so titles wrap where real ones will not.
- **Problem:** E6 (placeholders never look like links) was correct. But nobody has seen the row hover or active states, the real title lengths, or the fact sheet with real links. The system is untested with real content.
- **Refinement:** Add a non-indexed preview fixture with realistic, clearly fictional lengths (labelled synthetic, never deployed). P01 then reviews row hover, active and focus, plus title wrapping, before Gate B.
- **Benefit:** No surprise redesign at Gate B.
- **Source:** IMP (harden, edge cases). **Class:** Minor refinement (test fixture; owner content is unaffected).

### F8 · Medium · The Experience rail's chamfer sits mid-entry and reads as an arrow notch
- **Where:** `/experience/` (`crit/05`).
- **Evidence:** `plotted-ui.js` places each step at the midpoint between title tops, which falls beside the first entry's bullet list (y ≈ 425–455 at 1280 px), not in the gap between entries. Columns 1–3 are empty at desktop.
- **Problem:** The "<" notch beside the bullets looks like a pointer. DESIGN §7.4 asks for the step "between entries". The rail looks detached from the timeline's structure.
- **Refinement:** Place the chamfer in the inter-entry gap: midway between the end of entry n and the top of title n+1, aligned to the separator rule.
- **Benefit:** The rail reads as a sequence, not as decoration.
- **Source:** FD (structure must mean something), IMP. **Class:** Minor refinement.

### F9 · Medium · The Tools index repeats the privacy line and lists a tool that does not exist
- **Where:** `/tools/` (`crit/07`).
- **Evidence:**
  - "Runs entirely in your browser. Nothing is sent or stored." appears 4 times on one screen.
  - "[PLACEHOLDER: Text hasher]" has no link but has a plotted figure and the privacy claim.
- **Problem:** The repetition turns a strong claim into boilerplate. A figure and a privacy claim for an unbuilt tool strain "true or absent" (DESIGN principle 2).
- **Refinement:**
  - Keep the line once in the intro and drop it from the rows.
  - Hide unbuilt tools until they ship, or render them without a figure and with "Not yet built".
- **Benefit:** The claims carry weight again.
- **Source:** IMP (H8), FD (copy). **Class:** Minor refinement.

### F10 · Medium · Readout rules outrun their figures
- **Where:** Row, end and 404 figures (`crit/01`, `crit/06`, `this-does-not-exist__1280__light.png`).
- **Evidence:** A 240 px end figure sits over a 685 px rule. The end and 404 readouts break onto two lines at desktop despite the space.
- **Problem:** The rule looks like an underline to nothing. Information-bearing rules (DESIGN §2.3) should measure the thing they annotate.
- **Refinement:** Make the rule as wide as the figure (or the readout, whichever is longer). Apply the two-line break only below 480 px, as §7.5 says.
- **Source:** FD, IMP (H4). **Class:** Minor refinement.

### F11 · Medium · About repeats the Home hero exactly and leaves a large void
- **Where:** `/about/` at 1280 px (`about__1280__light.png`).
- **Problem:**
  - The same figure appears at the same size and in the same top-right position, so the second view adds nothing.
  - Below it, about 1000 px of the right column is empty while "How the figures are made" explains it in text only.
- **Refinement:**
  - Minor: place the figure beside "How the figures are made" so the explanation and the drawing sit together.
  - **Material (owner approval):** add a "construction" view on About only, showing run boundaries, the start and end, and the attempt count from the generator. This needs a DESIGN §7.3 exception to the "no labels on the drawing" rule.
- **Benefit:** About becomes the page that proves the engineering.
- **Source:** FD. **Class:** Minor refinement, or Material.

### Low (Cycle 03 polish)
| ID | Where | Problem and evidence | Refinement | Source |
|---|---|---|---|---|
| F12 | Mobile menu (`crit/10`) | "Close" is set in `--accent`, which is reserved for current and focus. The lower half of the menu is empty, and Security, Colophon and theme are reachable only in the footer | Close in `--ink`. Add the secondary links and theme control below the nav, all instant | IMP |
| F13 | `/projects/`, `/writing/` | No one-line intro after the `h1`, which DESIGN §6 requires. `/tools/` has one | Add placeholder intros | IMP |
| F14 | Fact sheet and row meta | "software", "system" and "research" appear as raw lowercase slugs among sentence-case values (`crit/04`) | Map them to labels ("Software") | IMP |
| F15 | Colophon prose | Inline `code` at 13 px inside 18 px body text looks undersized | Use about 0.9em for inline code in prose; keep `--size-data` for readouts | FD |
| F16 | End of About and Experience | Bare links "Experience" and "Projects" at the page end have no context | "Next: Experience", in plain words, no arrow | IMP |
| F17 | Home mobile | `contain-intrinsic-block-size: auto 420px` against actual 587–625 px sections, so the first scroll pass can shift the scrollbar (CLS is still 0) | Set the intrinsic size per section, or drop `content-visibility` on Home | IMP (audit, performance) |
| F18 | `global.css:98` | Hover colour uses `ease-out`. STANDARDS says hover and colour changes use `ease` | Use `ease` at 100 ms; it is barely perceptible either way | RA |

## Motion review (review-animations method)
| Before | After | Why |
|---|---|---|
| The failsafe shows the figure, then a later intersection replots it from zero (`plotted-ui.js` `observePlot`) | When the failsafe fires, mark the page as drawn and skip plotting | A drawing must never un-draw; the jarring change breaks standards 1 and 10 (F2) |
| `transition: color var(--dur-state) ease-out` | `transition: color var(--dur-state) ease` | STANDARDS: hover and colour change use `ease` (F18) |

- **Feel-breaking:** F2 only.
- **Correct, and should not change:**
  - The 1200 ms plot is a rare, first-view moment (STANDARDS frequency table: "can add delight") and runs once per session.
  - It animates only `stroke-dashoffset` and colour, through CSS keyframes, which run off the main thread.
  - The pen-up dot appears last.
  - The mobile menu has no animation.
  - The hover transition is colour-only.
- **Decision:** Block on F2 alone; Approve after the fix.

## Headlines in P04's lane (not assessed in depth)
- **Accessibility:**
  - 0 horizontal overflow across all 120 captures.
  - `document.getAnimations()` is 0 under reduced motion everywhere.
  - The menu opens with focus on "About", Esc returns focus to "Menu", and it opens with 0 animations (portal).
  - New risks: the duplicate sidenote announcement (F3), and placeholder rows whose states are untested (F7).
- **Performance:** The mobile LCP above 2.5 s (D-031) is still open with P03. Martian Mono loads late by design, so readouts show the metric-adjusted fallback first; acceptable. See also F17.

## Skill conflicts with DESIGN.md (not counted as findings; DESIGN.md wins)
- **FD:** It names hairline rules with zero radius, middle-dot meta strings and small monospace data labels as generic AI tells. Plotted mandates all three, deliberately (§3.2, §3.3, §7.5; `.agents/skills/README.md`).
- **FD:** It calls a near-black background with one bright accent generic. Plotted's graphite and amber "pen" is approved (§3.1).
- **RA:** It says reduced motion should be gentler, not zero. DESIGN §3.4 requires zero.
- **RA:** It asks for hover motion behind `(hover: hover)`. The site has only colour hovers, so nothing to gate.
- **IMP:** Its sub-agents, detector, snapshot persistence and end questions do not apply (see Method).

## Opportunities that fit Plotted (none need imagery or a portrait, D-020)
1. **Bespoke assets:**
   - A printed "contact sheet" page or Colophon section showing every figure on the site at row size: a true index of the work, generated at build time.
   - The OG image per project, using that project's figure; today only `callum-grey` has one.
2. **Personal storytelling without a photo:**
   - The owner's own seed words: for example, figures seeded from the places or years of each verified role on Experience, labelled honestly as seeds.
   - A short "why figures" note in the owner's voice on About.
3. **Technical illustration:** In write-ups, plotted diagrams that use the same grammar and lattice (orthogonal runs, one cut) for real system flows. This needs a DESIGN extension, so it is **Material (owner approval)**.
4. **Distinctive interaction:**
   - The Token inspector flags risky claims (`alg: none`, an expired `exp`, a missing `exp`) in plain words (F4).
   - "Replot" on the About figure, honouring reduced motion and the once-per-session rule, as an explicit user action, so the signature moment is user-triggered.
   - A seed field on the Colophon ("Type any name to see its figure"), run client-side.

## What is fine and should not change
- The R1–R10 route grammar and its output. Figures read as composed, chamfered routes, not lightning bolts, and the readouts are honest.
- About's "How the figures are made" and the Colophon "Figures" text: plain, exact, and the best brand copy on the site.
- Token inspector craft: the privacy and limits stated above the input, the "decodes only, never trust" warning, the specific invalid message, and the empty state "Paste a token to decode it."
- Restraint: no cards, shadows, glow or gradients. Theme control as plain radios. Accent used as ink. Underlined links. A non-sticky header.
- The mobile menu opening instantly with a focus trap; mobile full-bleed hero and detail figures; one canonical figure per seed (identical at every width).
- The 404 figure that stops after 2 segments, and its readout "2 segments · length 4.0 u": witty, on-brand and true.
- The project fact sheet in the margin, baseline-aligned (D-028).
