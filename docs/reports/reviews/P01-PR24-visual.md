# PR #24 visual disposition: P01 (Creative Director)

**PR:** #24 (`feat/about-construction-b` at `8bfaf13`, Vellum). F11b variant B, D-034.
**Spec:** DESIGN §7.3 exception in PR #23 (`065effe`, plus `349a4b0` from this review).
**Reviewer:** P01 (Saffron). **Date:** 2026-12-05.

**Evidence:**
- Vellum's `after/` method and full-page captures at 360, 768, 1280 and 1440px in both themes, against `before/`.
- My own Playwright measurements on the after preview, `:4325`, at 360, 390, 768, 1280 and 1440px.

## Verdict: **PASS WITH CHANGES** (4 required, 1 nit)
From 768px up, the drawing is right. All 13 runs are numbered. My craft notes are fixed: "13" sits inside the frame strip, and "9" is off its cross. The frame is at the lattice edge, joints and pen labels are as specified, and the readout is two deliberate lines. It matches §7.3 and reads as the working drawing the owner chose. The required changes are all below 768px, plus one line of copy.

## Required changes
**C1 · Construction readout: use the narrow form when the column can't fit the line** (M00's 360px finding).
- **Problem:** at 360 and 390px, the readout wraps by flex as:
  - "attempt 1 of 400 ·" (a trailing separator);
  - "bounding box 11 × 7";
  - "13 runs: 11 straight," and "2 chamfers, 0 cuts" (a split phrase).
  That breaks "no lone item, no stray separator".
- **Fix:** when the container can't fit the second line (about 41ch), render the narrow form, four lines with no separators:
  ```
  attempt 1 of 400
  bounding box 11 × 7
  13 runs:
  11 straight, 2 chamfers, 0 cuts
  ```
  - Put the separator `·` in its own element, hidden in the narrow form.
  - Use a container query on the readout, not the viewport.
- The normal readout above it keeps its existing two-line form (seed / measure), so the total is 6 lines at 360px.
- **AC:** at 360, 390 and 768px, no line ends in "·" and no line ends in ",".
- DESIGN §7.3 now specifies this form (`349a4b0` on PR #23).

**C2 · Keep the figure within the text column below 768px.**
- **Problem:** the stage bleeds to the viewport edges (`construction.css` `@media (width < 768px)`, negative `--margin`). At 360px the SVG spans 0–360 against a column of 20–340, and the frame sits 11px from the screen edge. No other figure on the site breaks the column, and below 768px there are no run numbers that need the room.
- **Fix:** remove the bleed rule; the drawing scales to the column (320px at 360).
- **AC:** the SVG and frame lie within the `h2`'s column at 360, 390 and 768px. 0 label collisions. `scrollWidth` equals the viewport width.

**C3 · Keep "pen down" inside the drawing.**
- **Problem:** at 360 and 390px the label hangs below the SVG: 1499–1517 against an SVG bottom of 1507 at 360. It sits in the gap above the readout rule, detached from its dot.
- **Fix:** place it inside the frame strip, as at 768px and up.
- **AC:** both pen labels lie within the SVG box at every width.

**C4 · Reading order below 1024px: method text first, then the figure.**
- **Problem:** below 1024px the page reads `h2` → drawing → readout → "How this figure was built" (5 items) → the method text. A reader meets "runs", "chamfers" and "attempt 1 of 400" before the paragraph that explains them. At 360px that's about 600px of construction before the explanation.
- **Fix:** put the method paragraphs before the figure in the DOM. From 1024px up the grid still places the figure beside the text, top-aligned to the `h2` (F11a). Screen readers get the same, better order.
- **AC:** below 1024px the order is `h2`, method text, figure, readout, list. The F11a alignment test passes unchanged from 1024px up.

**C5 · Copy: "beside" is wrong below 1024px** (M00's finding; my copy from PR #10).
- In `src/content/about.ts`, replace "The figure beside this text was drawn from “callum-grey”." with **"The figure on this page was drawn from “callum-grey”."**
- It is true at every width and in any order.
- P01 updates `docs/brand/content-fixture.md` to match, after merge or in the same PR, as M00 prefers.

## Nit (optional)
- At 768px the notes list wraps "No long / cut." with the word "cut." alone. Use a no-break space in "long cut".

## Matches §7.3 (from 768px up): yes
| §7.3 item | Result |
|---|---|
| Only About, only `callum-grey`; Home and other figures unchanged | Yes. Vellum's markup diff: 23 figures on 31 pages, 0 differences |
| Joints: 5 × 5px open squares in `--figure` | Yes |
| Run numbers 1…n, chamfers numbered, hidden below 768px | Yes. 13 of 13 at 768, 1280 and 1440px; none at 360 and 390px |
| Pen labels | Yes. Fix the 360/390px placement (C3) |
| Frame at the lattice edge | Yes. A one-cell gap to the route at every width |
| Two-line construction readout | Yes from 768px up. Below that, see C1 |
| No new colours, fills or arrows; route dominant | Yes |
| `aria-hidden` marks, visible list, values from `explainPlot()` | Yes |
| Nothing animates | Yes. A 0s visibility step after the plot settles; none under reduced motion |

## Not in scope (noted)
- **Kestrel N1:** the About figure sits 1.1–1.5 viewports down, so the plot completes by failsafe unseen. That's unchanged from main. C4 moves it slightly further down below 1024px. That's acceptable: the drawing is static there, and on About the explanation should come first.

## Final: `b155103` (2026-12-05)
**Verdict: PASS. PR #24 is clear from P01.** I viewed Vellum's `after-c/` method captures at 360, 390, 768 and 1440px against my ACs, and read `HANDOVER-C.md`.

| Change | Result |
|---|---|
| C1 Narrow readout | **Met.** At 360px, four lines (`attempt 1 of 400` / `bounding box 11 × 7` / `13 runs:` / `11 straight, 2 chamfers, 0 cuts`) with no stray separator. At 390px the 350px column fits the 338px line, so the container query keeps the two-line form, which is correct. e2e checks that no line ends in "·" or "," at six widths |
| C2 No bleed | **Met.** The figure sits within the column at 360, 390 and 768px |
| C3 Pen labels inside | **Met.** See the judgement below |
| C4 Order below 1024px | **Met.** `h2`, method text, figure, readout, list. At 1440px the figure is still beside the text and top-aligned (F11a) |
| C5 Copy | **Met.** "The figure on this page was drawn from “callum-grey”." P01 updates `content-fixture.md:152` after merge |
| Nit "long cut" | **Met** |

**Judgement: "pen down" stacked as "pen" / "down" at 320px and 384px figure widths. Accepted.**
- At those widths there are only 2.5 free cells (46–56px) beside the dot, against a 61px label. Stacking keeps the label attached to its dot and inside the frame.
- It reads naturally, right-aligned to the dot, in the same type and colour, and the visible list carries the words anyway.
- The alternatives are worse: a smaller size breaks the type scale; moving it away from the dot breaks the attachment; dropping the label breaks §7.3, which keeps pen labels below 768px.
- I'm not changing §7.3 for this. "Beside the existing dots" still holds.

**Gates (Vellum):**
- lint, typecheck and unit 97/97 pass; e2e 164 passed.
- Generator: 0 differences in 80,072 plots. Other pages: 0 differences across 23 figures.
- `/about/` JS: 154,665 B, 9,175 B under budget.
