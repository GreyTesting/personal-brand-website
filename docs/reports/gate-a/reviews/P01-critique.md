# Gate A design critique: P01 (Creative Director)

Reviewer: P01 (Saffron). Date: 2026-12-04. Rubric: `docs/brand/critique-rubric.md` (approved, main `0be9704`).
I scored independently and have not read any P04 file.

**Builds scored**

| Concept | Branch | Commit | Preview |
|---|---|---|---|
| A "Margin" | `proto/concept-a` | `5228949` | :4201 |
| B "Plotted" | `proto/concept-b` | `6267e2c` | :4202 |
| C "Grey Scale" | `proto/concept-c` | `29bf142` | :4203 |

## Method and evidence
- **Screenshots I captured myself** with Playwright (Chromium from the prototype worktree; nothing installed). They are full-page, with reduced motion emulated so every page shows its final state.
  - Pages: Home, Project detail (`ledger-of-changes`), Tools and About.
  - Sizes and themes: 360px and 1440px, light and dark (`colorScheme` emulation).
  - That is 16 PNGs per concept, in `reviews/p01/concept-{a,b,c}/{home,project,tools,about}-{360,1440}-{light,dark}.png`.
  - **I viewed them all before scoring.** I did not capture 768px: no layout question at 1440 or 360 required it, and each builder's own 768 captures exist.
- **Favicons:** each concept's shipped favicon file rendered at 16px and 32px on a light and a dark tab-strip colour: `reviews/p01/favicons-dpr1.png` and `favicons-dpr2.png`.
- **Light metrics** from the same runs: resource bytes, font bytes and horizontal overflow. **No horizontal overflow on any of the 48 captures.**
- **Limits, stated honestly:**
  - I did **not** run axe, Lighthouse, a keyboard walk or 200% zoom myself.
  - Accessibility, Responsiveness and Performance are P04-authoritative under the rubric. My scores there are **provisional**, drawn from my screenshots plus the builders' reported results (read in their `NOTES.md`, not verified by me).
  - The byte counts come from the local `npm start` server, which may not compress responses. Compare them across concepts, not against the rubric's absolute bands.
- **The previews went offline during my review.** Ports 4201–4203 refused connections at about 18:43, after all 48 page captures were done. I didn't stop them. I took the favicon check from the shipped source files in each worktree instead.

## Summary scores (P01 sheet)

| Criterion | Weight | A "Margin" | B "Plotted" | C "Grey Scale" |
|---|---|---|---|---|
| Originality | 20 | 2 | **4** | **4** |
| Credibility | 15 | **4** | **4** | 3 |
| Visual craft | 15 | 3 | **4** | 3 |
| Accessibility *(provisional; P04 decides)* | 15 | 4 | 4 | 4 |
| Responsiveness *(provisional)* | 10 | 4 | 4 | 4 |
| Performance *(provisional)* | 10 | 2 | 3 | 3 |
| Extensibility | 5 | 4 | **5** | 4 |
| Fidelity to brief | 10 | 4 | 4 | **5** |
| **Weighted total / 100** | | **65** | **79** | **74** |

Blockers on my sheet: none. No invented facts were found; every unverified item renders as `[PLACEHOLDER: …]`.

**My recommendation: B "Plotted"**, with C close behind. B leads by 5 points, which is just outside the rubric's tie threshold ("fewer than 5"). The final call waits for reconciliation with P04: a 1-point change in any P04-authoritative criterion could turn this into a tie, and then both go to the owner.

---

## Concept A: "Margin" (Editorial Precision)

### Score sheet
| Criterion | Score | Evidence | Notes |
|---|---|---|---|
| Originality | 2 | `home-1440-light`, `project-1440-dark` | Well set, but it reads as a premium blog theme. The margin column is the only signature, and at 1440 it sits so far right it looks like a separate sidebar, not annotation. |
| Credibility | 4 | `home-1440-light`, `home-360-dark` | Calm, readable, honest placeholders; orients in seconds. The security association exists only in the copy. |
| Visual craft | 3 | `about-1440-light`, `home-1440-light` | Good type (Newsreader at display size is handsome). But there is large dead space between sections, and the About portrait is badly composed (see below). |
| Accessibility (prov.) | 4 | builder NOTES (axe clean, focus trap) | Contrast in screenshots matches the tokens. Not independently walked. |
| Responsiveness (prov.) | 4 | `home-360-*`, `project-360-*` | Margin notes collapse well into indented asides. On mobile the empty portrait slot takes about a full screen. |
| Performance (prov.) | 2 | metrics | Heaviest: about 298 KB of fonts (all other concepts are under 81 KB), including a 147 KB italic file that is preloaded but barely used. |
| Extensibility | 4 | Projects rows, long title | A simple row and margin grammar that scales to many items and long articles. |
| Fidelity | 4 | brief §5–§13 | Faithful. Deviations are documented and justified (fallback metrics, curly quotes, Base64 tool by M00 ruling). |
| **Total** | **65** | | |

### Deviations from its brief
- **Justified:** curly quotes; Times-based fallback metrics (a `next/font` limitation); dark `accent-hover` added; Home tool row uses a text link (matches the brief); extra placeholders for the article furniture.
- **Not justified (craft):** the About page portrait composition. The `currentFocus` note is indented with no anchor, and the caption rule and "[PLACEHOLDER: portrait caption]" float above and to the right of the slot instead of under it on the caption rule. The margin grammar breaks on the one page where the portrait matters most.
- **Partly justified:** the tablet layout is single-column flow rather than an explicit 8-column grid. It looks equivalent in the builder's 768 captures.

### Originality vs generic-AI patterns
- **Avoided:** cream and terracotta (the paper is a cool `#F5F6F4`), eyebrows, cards, pills, arrows, gradient.
- **Still generic:**
  - Serif display plus small grey sans metadata plus very generous white space is the house style of countless Ghost and Substack themes.
  - Bold serif list titles followed by a regular summary is the default blog index.
  - The margin column, at 1440px, is about 130px from the reading column with nothing connecting them, so it reads as "right sidebar", the opposite of the brief's intent.

### What is genuinely distinctive
- The caption rule that leaves the monogram lockup and bleeds off the page edge in the footer: a real link between mark and layout.
- The baseline-aligned margin notes on project rows (year, role, type) read as precise and bookish.
- The best long-form reading experience of the three.

### Three most important improvements if chosen
1. **Bring the margin in.** Tie the margin column to the text: narrower column-9 gutter at wide widths, plus a hairline or a hanging alignment that makes notes visibly belong to their paragraph. Today the signature disappears at 1440.
2. **Give it one ownable element beyond restraint.** Make the caption-rule system stronger and more frequent, or develop a distinctive numeral and date style in the margin. Without that, A remains "a nice serif blog".
3. **Fix About and the payload.** Recompose the portrait slot with its caption on the rule beneath it, and anchor the focus note in the margin. Stop preloading the italic (about 147 KB) and subset further.

### Monogram in situ
- **Header:** A1 at about 24px is clean in both themes and reads "CG". The thick and thin contrast survives at header size.
- **Footer:** the A2 lockup with the bleeding rule is the nicest mark and layout moment in this concept.
- **Favicon:** A1 on a paper-coloured square. At 32px it is legible. At 16px the hairline C fades into the G, and on a dark tab strip it becomes a light tile. It is weak, as predicted in the monogram study. A heavier favicon cut is required if A is chosen.

### Photographic dependency
**High.** The portrait slot is the largest object in the Home first viewport at 1440px and fills about one full screen on mobile. Without a real photograph the page looks unfinished, and with one the result depends on photo quality and art direction. It also means publishing an owner image (an owner-approval item under AGENTS rule 2). If the owner does not want a portrait, A loses its human centre and becomes a plain text site.

---

## Concept B: "Plotted" (Engineering Identity)

### Score sheet
| Criterion | Score | Evidence | Notes |
|---|---|---|---|
| Originality | 4 | `home-1440-dark`, `project-1440-light` | The only concept whose imagery is genuinely its own: computed figures with truthful readouts. Docked from 5 because the figures don't yet look *authored* (see below). |
| Credibility | 4 | `home-1440-dark`, `home-360-light` | Strong engineering signal. The live, decoded Token inspector preview on Home shows the security competence through behaviour (D-010) without any cliché. |
| Visual craft | 4 | all B captures | Consistent rhythm, rules and type. Small faults (below) keep it from a 5. |
| Accessibility (prov.) | 4 | builder NOTES (axe zero, focus trap, CLS ≈ 0) | Not independently walked. |
| Responsiveness (prov.) | 4 | `home-360-light`, `project-360-*` | Figures stack above titles as briefed. Figure annotations wrap awkwardly at 360px. |
| Performance (prov.) | 3 | metrics | Lightest fonts (34–71 KB); total weight similar to C. |
| Extensibility | 5 | generator, `project-1440-light` | Deterministic and tested. Any new project, tool or article gets a unique figure for free. |
| Fidelity | 4 | brief §6–§13 | Very close. Approach shows one paragraph where the fixture asks for three. The figure's lattice scales inside its box (documented, justified). |
| **Total** | **79** | | |

### Deviations from its brief
- **Justified:** the lattice scales uniformly inside each figure box to keep 45° geometry (documented); trailing-slash URLs (a platform convention); the Base64 tool stays for platform compatibility (M00 ruling).
- **Unjustified, minor:**
  - **Straight quotes** in fixture copy (`"what could go wrong?"`, `I've`), where DESIGN.md requires curly ones.
  - Project detail Approach shows a single paragraph (the fixture allows three repeats to test long form).
  - The About page carries no figure or motif at all, which is the brief's "one bold thing per page" rule missed on a secondary page.

### Originality vs generic-AI patterns
- **Avoided:** acid green, terminal cosplay, circuit-board imagery, glow and background grids. The lattice appears only inside figures.
- **Watch:**
  - Graphite plus monospace metadata plus a hairline between every list row sits near the "developer portfolio" default (cluster 2 and template chrome). The mono is honest data (dates, seeds), but it is used often. Keep it rare.
  - The **contact sentence is rendered as a giant underlined link**, which reads like a template CTA.
  - The middle-dot readout is permitted only because it is real data.

### What is genuinely distinctive
- Figures generated from each item's name, with **true** readouts (`seed ledger-of-changes · 25 segments · length 49.2u`). This is the most honest and ownable image system of the three, and it needs no photography or stock.
- The decoded Token inspector preview on Home: the site proves capability instead of claiming it.
- The amber "pen" colour is used with real restraint.

### Three most important improvements if chosen
1. **Make the figures look authored, not random.** Several plots read as zigzag "lightning bolts" or arbitrary arrows (Home hero, `quiet-hours`). Constrain the walk: fewer, longer runs; a clear start-to-end direction; a minimum turn spacing; bias toward closed or near-closed forms; keep the hero composed within a margin. It should still be deterministic, just with better taste in the rules.
2. **Carry the motif and the security voice into secondary pages.** About, Experience and Writing need a seeded figure or a deliberate typographic moment. About also needs the explicit security content D-010 asks for (as placeholders until the owner writes it).
3. **Craft pass:**
   - Curly quotes.
   - Annotations that never wrap at 360px (shorten or stack them).
   - Align small list figures to the same left edge as their annotation (they are centred now).
   - Make the contact sentence a heading with a separate email link rather than a giant underlined line.
   - Restore the three Approach paragraphs.

### Monogram in situ
- **Header:** B3 at about 24px is crisp. At that size it reads slightly as "[G", but it is clearly a constructed mark and suits the system.
- **Footer:** B1 sign-off.
- **Favicon:** B1 (SVG plus 32px PNG) is **the best favicon of the three.** It is pixel-exact at 16px and legible on both light and dark tab strips.

---

## Concept C: "Grey Scale" (Personal Signature)

### Score sheet
| Criterion | Score | Evidence | Notes |
|---|---|---|---|
| Originality | 4 | `home-1440-light`, `home-360-dark` | The most *personal* identity: the name made into a construction system on literally grey surfaces, set in expanded Archivo. Docked for the heavy-bullet look (below). |
| Credibility | 3 | `home-1440-light`, `project-1440-dark` | The mark is so large and the markers so heavy that the identity competes with the work. Dotted underlines on every placeholder make most of the page look like links, which costs clarity. |
| Visual craft | 3 | all C captures | The module discipline is excellent (the builder audited 1,130 spacing values). But the hero G is weak and the markers are visually loud, especially as white squares in dark mode. |
| Accessibility (prov.) | 4 | builder NOTES (axe zero on 18 routes, focus trap) | The placeholder underline issue may also confuse link affordance; P04 should look. |
| Responsiveness (prov.) | 4 | `home-360-dark`, `tools-360-*` | The hero above the name on mobile works; the marker rows collapse well. |
| Performance (prov.) | 3 | metrics | Fonts about 81 KB (one variable family); total similar to B. |
| Extensibility | 4 | Tools index legend | Clear module rules. A new content type needs a new tile meaning, and the legend has to grow with it. |
| Fidelity | 5 | brief §5–§13 | The most faithful build. Every deviation is documented with sound reasons (hero below 1280, Home accent tile, hairline seams). |
| **Total** | **74** | | |

### Deviations from its brief
**All documented and justified:**
- The hero stacks below 1280px.
- The 6×4 mobile hero is not a whole-module multiple.
- Home uses the hero bar as its single accent tile.
- Hairline strokes hide tile seams.
- The italic isn't shipped.
- Trailing slashes.
- The Base64 tool was added by M00's ruling.

**One builder choice I'd overturn:** the dotted underline used to mark placeholders. It is applied to nearly all body copy, so link affordance is lost. The fixture asks for a subtle style; this one is not subtle at fixture density.

### Originality vs generic-AI patterns
- **Avoided:** cards, bento, glow, pills, soft radii, cream, eyebrows.
- **Watch:**
  - Huge wide grotesk plus big black geometric blocks drifts toward the current "Swiss/brutalist portfolio" trend.
  - The **black-square list markers repeated at every row and every h2 read as oversized bullets**: decoration in practice, even though each one encodes a type.
  - On the project detail page, a square beside every section heading adds noise without information: everything on that page is a project.

### What is genuinely distinctive
- The idea that the whole site is built from the monogram, with one accent tile per page, is the most ownable *brand* system of the three.
- The real grey surfaces (`#E4E4E2` and `#262728`) are a quiet, smart use of the surname, and genuinely unlike other personal sites.
- Width as the only typographic contrast in one family is elegant and coherent.
- The C2 seal works superbly in the header.

### Three most important improvements if chosen
1. **Quieten the markers.** Halve the list-marker size, use `grey-mid` instead of `ink` for markers (keep `ink` for the hero), and drop markers beside section headings on detail pages. They should be type signals, not bullets.
2. **Fix legibility and placeholders.**
   - Redraw the hero G on the tile grid so its bar and aperture read clearly at 1440px. It currently reads as "C" plus a blue block.
   - Replace the dotted placeholder underline with a non-link treatment (for example a faint background tint), so real links stay distinct.
3. **Rebalance the hierarchy toward the work.** Reduce the hero construction so the name, role and first project sit in the first viewport at 1440px. Then fix the favicon's dark-tab case (below).

### Monogram in situ
- **Header:** the C2 seal at 28px is the strongest header mark of the three.
- **Sign-off:** the C3 flourish at 48px works.
- **Hero:** the C1 construction is striking but the G reads poorly.
- **Favicon:** C2 is excellent on light tab strips. However, it uses `prefers-color-scheme` *inside* the SVG, so on a light-mode OS with a dark browser theme it renders near-black on near-black and **disappears** (see `favicons-dpr1.png`, dark column). Ship it with its own contrasting background, or without the media query.

---

## Comparative view

**Which concept best fits the positioning?** The brand line is "builds things carefully: an engineer's precision and a security mind's sense of what could go wrong", with security explicit in content and never a visual cliché (D-010).

**B "Plotted" fits it best.**
- It is the only concept whose signature is itself *evidence of engineering*: deterministic, tested, honest about its own measurements.
- It is the only one that demonstrates the security-minded behaviour on the homepage (a working, client-side token decode with its privacy line).
- It needs no photograph and no invented imagery.
- It scales with zero design effort per new item.

Its risk is aesthetic, not structural: the figures must be tuned until they look composed rather than random. That is a contained, solvable task.

**C "Grey Scale" is the strongest *personal brand*.**
- It is the most recognisable and the most "Callum Grey", and has the best mark and system.
- It currently over-spends its boldness: the mark competes with the work, and the markers and placeholder styling add noise.
- If the owner values a personal signature over an engineering signal, C is the right choice, and its fixes are equally contained.

**A "Margin" is the most refined reading experience but the least individual.** It also depends on a portrait the owner has not yet supplied. I would not recommend it unless the owner specifically wants an editorial, writing-first site with a photograph.

**Hybrid: one coherent option, not a collage.** Keep **B as the system**, and borrow **C2's seal discipline for the mark family only if B3 is judged too austere.** I don't recommend that; B1 and B3 already form a consistent family. The one idea from A worth carrying into B is the **margin fact sheet aligned to text baselines** for project details, because it is a layout rule, not a style. Mixing C's grey surfaces or tile markers into B would give two competing graphic systems, so I advise against it.

**Recommendation to the owner (pending P04 reconciliation):** choose **B "Plotted"**, with the three improvements above as Cycle 02 entry work. If the owner prefers a more personal and less technical feel, choose **C** with its three fixes. Both are viable; A is not recommended.

## Files
- This critique: `docs/reports/gate-a/reviews/P01-critique.md` (not committed, as instructed).
- My captures: `docs/reports/gate-a/reviews/p01/concept-{a,b,c}/` (16 PNGs each).
- Favicon renders: `docs/reports/gate-a/reviews/p01/favicons-dpr{1,2}.png`.
