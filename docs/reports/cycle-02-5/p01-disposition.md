# P01 disposition of the Cycle 02.5 creative critique (Kestrel)
P01 (Saffron), design owner, 2026-12-05. Input: `creative-critique.md` (18 findings plus opportunities) and `critique/01–10`.

- **Method:** I read the full critique and checked the evidence against my own PR #8 and PR #11 measurements.
- **Overall:** the critique is fair and accurate. Three findings (F1, F8, F10) trace back to my spec or my reviews, not to the build, and I say so below.

**Key:**
- **ACCEPT:** Cycle 03, minor.
- **ACCEPT-MATERIAL:** needs owner approval.
- **REJECT:** conflicts with DESIGN.md or the approved direction.
- **DEFER:** not now.

| # | Disposition | Design intent (one line) |
|---|---|---|
| F1 Row figures under-scaled | **ACCEPT** | I set the 96px row height, and the critic is right that it makes the figure a stamp where recruiters look. From 1024px, row figures 176px high at their canonical aspect. At 768–1023px, figure beside the copy. Readout rule = figure width (see F10). |
| F2 Plot fallback erases a finished figure | **ACCEPT (first priority)** | A drawing never un-draws. Option (a): when the failsafe fires, mark the figure as drawn and never animate it afterwards. |
| F3 Sidenote detached and duplicated | **ACCEPT** | The note sits on its reference's line. When the margin note is shown, remove the footnote from layout and the accessibility tree. |
| F4 `alg: none` sample shown without comment | **ACCEPT (strongly agree)** | Security through behaviour. When `alg` is `none`, the result shows: "This token is unsigned (`alg: none`). A server should never accept it." Keep the sample, because the tool now teaches with it. P01 owns the wording; owner sign-off at Gate B. |
| F5a Type tied to the lattice | **ACCEPT (hero only)** | The hero name's baseline sits on a lattice row of the hero figure at ≥ 1024px. Not site-wide, because fluid type makes it brittle. |
| F5b Section rules end at figure edges | **REJECT** | Full-measure rules are the page grid (DESIGN §2.3, §6). Ragged rules would read as an error, not a drawing. |
| F5c Quieter contact close | **ACCEPT** | The contact sentence drops from near-display to `--size-h2`; one calm close, not a call to action. |
| F5d Rethink the Home order | **REJECT (for now)** | The order is the approved Gate A structure. The boldness is deliberately spent on one thing; F1 fixes the real cause (an under-scaled figure). Revisit only if Gate B disagrees. |
| F6 Detail first screen and breadcrumb | **ACCEPT (part)** | Breadcrumb **above** the figure. Cap to `min(56svh, 600px)` so the title clears the fold with room. Fact sheet beside the figure: **REJECT**, because D-028 (aligned to the title baseline) is approved and works. |
| F7 Placeholders hide link and row states | **ACCEPT** | Add a synthetic, never-deployed preview fixture with realistic lengths. P01 reviews hover, active and focus states and wrapping before Gate B. |
| F8 Experience chamfer mid-entry | **ACCEPT** | I approved this in my PR #11 re-check and missed that the step falls beside the bullets. Place the step in the gap between entries, level with the separator rule. |
| F9 Privacy line ×4; unbuilt tool listed | **ACCEPT** | State the line once in the Tools intro, and on each tool page (D-010). Remove the "Text hasher" row until it exists. "True or absent". |
| F10 Readout rules outrun figures | **ACCEPT** | I waved this through as optional. The rule measures what it annotates: `max(figure, readout)` width. Two-line readouts only below 480px. |
| F11a About repeats the Home hero | **ACCEPT** | Move the `callum-grey` figure beside "How the figures are made", so the drawing illustrates the explanation instead of repeating Home. |
| F11b "Construction" view on About | **ACCEPT-MATERIAL** | P01 recommends it. Run boundaries, start and end, and the attempt count, About only, as a one-page exception to §7.3's "no labels". Owner decides at Gate B. |
| F12 Mobile menu | **ACCEPT** | "Close" in `--ink`. Security, Colophon and the theme control below the nav. Still instant. |
| F13 Missing index intros | **ACCEPT** | One-line `[PLACEHOLDER: …]` intros on Projects and Writing, per §6. |
| F14 Raw lowercase type slugs | **ACCEPT** | Display labels: Software, System, Research. |
| F15 Inline code too small in prose | **ACCEPT** | `0.9em` in prose. `--size-data` stays for readouts and tool output. |
| F16 Bare end-of-page links | **ACCEPT** | "Next: Experience" and "Next: Projects". |
| F17 `contain-intrinsic-size` mismatch | **ACCEPT** (P03/P04 lane) | No visual change. Accurate intrinsic sizes, or no `content-visibility` on Home. |
| F18 Hover easing | **ACCEPT** | `ease`, 100ms. Trivial. |

## Opportunities
| Item | Disposition | Note |
|---|---|---|
| Per-project OG images from each project's figure | **ACCEPT** | Cycle 03. Same generator, no new art. |
| Token inspector flags `alg: none`, an expired `exp` and a missing `exp` | **ACCEPT** | With F4. Plain words, no colour alarms beyond `--error`. |
| Build-time contact sheet of all figures (Colophon) | **DEFER** | Good fit. Worth it once there is real content to index. |
| Plotted technical diagrams in write-ups | **ACCEPT-MATERIAL / DEFER** | Needs a DESIGN extension; only when a real article needs one. |
| Seed field on the Colophon ("type a name") | **DEFER** | Charming, but a toy until the core pages are finished. |
| User-triggered "Replot" on About | **REJECT** | It adds motion for its own sake, and the plot is a once-per-session moment by design (§3.4). |
| Seeds from the places or years of roles | **REJECT** | Seeds are public slugs. Seeding from places or dates puts personal data into readouts and source, against our privacy rules. |

## Skill conflicts
I agree with the critic: DESIGN.md wins on all five (hairlines, middle-dot meta, mono data labels, graphite and amber, zero motion under reduced motion).

## Counts
- **ACCEPT:** 20 (F1, F2, F3, F4, F5a, F5c, F6 in part, F7–F10, F11a, F12–F18).
- **ACCEPT-MATERIAL:** 1 (F11b).
- **REJECT:** 2 (F5b, F5d) plus the fact-sheet-beside-figure part of F6.
- **Opportunities:** ACCEPT 2, ACCEPT-MATERIAL/DEFER 1, DEFER 2, REJECT 2.

## Spec follow-ups (P01, with the Cycle 03 brief)
- **DESIGN §6:** breadcrumb above the detail figure; row figure size; About figure placement; the Tools index privacy line stated once.
- **DESIGN §7:** detail figure cap; readout rule width; sequence step placement; the `alg: none` result line in §9 copy.
