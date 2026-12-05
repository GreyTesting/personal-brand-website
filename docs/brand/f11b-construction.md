# F11b · About "construction" view: creative treatment (P01)

**Status:** an **optional, Material** item. It needs owner selection (PBW-RPT-004 §8; `p01-disposition.md` F11b).
- **Prototype:** Lathe builds it on an isolated branch, `proto/f11b-construction`, from `main`. **That branch is never merged without the owner's selection.**
- **Review:** P01 reviews renders at 360, 768, 1280 and 1440px in both themes.
- **If selected:** DESIGN §7.3 gains a single, About-only exception to "no labels on the drawing". Nothing else changes.

## 1. Idea
About is the page that explains how the figures are made. The construction view lets the owner's figure **show its working**:
- the runs it is built from;
- where the pen went down and came up;
- the frame it stays inside;
- the attempt that passed the rules.

It turns the method text from a claim into evidence. A reader can count the runs and check them against the readout. It is the engineering made visible, in the drawing's own grammar, with no illustration added.

## 2. What is shown (on the `callum-grey` hero figure, About only)
| Layer | Mark | Style |
|---|---|---|
| Route | Unchanged | `--ink`, 1.5px. It stays the strongest mark |
| Run joints | A 5 × 5px open square at every vertex where one run ends and the next begins | `--figure` 1px stroke, non-scaling |
| Run numbers | `1` … `n` at each run's midpoint, offset 0.35 cell to the side away from the route's centroid | Martian `--size-data`, `--ink-2` |
| Pen down and pen up | The existing dots, plus the words "pen down" and "pen up" beside them, on the side with the most free space | Hanken `--size-small`, `--ink-2` |
| Frame margin (R1) | The inner frame, one cell in from the edge, as a 1px rectangle | `--figure`, 1px |
| Chamfers and the cut | The labels "chamfer" (L = 1) and "cut" (L ≥ 3) instead of the run number, for diagonal runs | Hanken `--size-small`, `--ink-2` |
| Construction readout | A second readout line under the normal one, for example `attempt 4 of 400 · 13 runs: 11 straight, 2 chamfers, 0 cuts · bounding box 12 × 7` | Same as the readout (§7.5), on the same rule |

**Rules:**
- **No new colours, no fills, no arrows.** The lattice stays as specified in §7.3.
- **Labels never overlap the route or each other.** If a label can't be placed with at least 4px clearance, drop it from the drawing. The notes list (§4) still carries it.
- **Below 768px:** hide the run numbers and the "chamfer" and "cut" labels, which would be too dense. Keep the joints, the pen labels and the construction readout.

## 3. Two variants for the owner to choose between
- **A · On request:** a secondary text button under the figure, "Show construction" / "Hide construction" (`aria-pressed`). Default off. Instant, not persisted.
- **B · Always on:** About shows the construction view permanently. The Home hero stays clean, so About becomes the "working drawing" of the same figure.

**P01 recommends B** (bolder, and it is About's whole point), subject to the renders. Lathe builds both, switched by a build-time flag on the prototype branch.

## 4. Accessibility
- **Text alternative:**
  - The SVG keeps `role="img"` and its `aria-label`. The construction marks are `aria-hidden`.
  - Directly under the figure, a visible list titled "How this figure was built" carries the same facts in words. For example:
    - "Starts at column 15, row 8; ends at column 15, row 1."
    - "13 runs: 11 straight, 2 one-cell chamfers, no long cut."
    - "Every turn is 45° or 90°."
    - "Stays one cell inside the frame."
    - "Passed the rules on attempt 4 of 400."
  - Values come from the generator, never typed by hand.
  - In variant A the list shows and hides with the layer. The button controls both (`aria-controls`).
- **Motion:**
  - No animation of construction marks, ever.
  - With motion allowed, the marks appear at once when the plotting settles (after `--dur-settle`).
  - With reduced motion, they render with the complete figure at first paint. `document.getAnimations()` stays empty.
- **Contrast:**
  - Construction lines use `--figure`, which meets ≥ 3:1 on `--bg` in both themes (non-text, WCAG 1.4.11).
  - Labels use `--ink-2` (≥ 4.5:1).
  - The route in `--ink` remains visibly dominant.
- **Targets and zoom:** the toggle (A) has a ≥ 44 × 44px hit area. The view survives 200% zoom at 360px with no horizontal scroll; labels drop before they collide.

## 5. Engineering constraints (Lathe)
- **Generator unchanged.** Add a pure `explainPlot(seed, kind)` that returns the runs, joints, effective seed, attempt index, counts and bounding box. **Test:** its path equals `plotFromSeed(seed, kind).path` for the fixture seeds and 2,000 generated seeds.
- **Build time only:** no client-side generation, and no new JS beyond the variant A toggle. Keep the route budget of 160 KiB.
- **Gates still hold:** CSP, axe 0, and 44px targets.

## 6. Acceptance for the P01 review (prototype)
- Renders at 360, 768, 1280 and 1440px, both themes, both variants, viewed by P01.
- The run numbers count 1…n, with n = the readout's segment count.
- Zero label overlaps, measured as bounding-box intersection.
- The notes list text matches the generator output.
- With reduced motion, zero animations.
- Verdict: **recommend**, **recommend with changes**, or **do not recommend**. The owner then selects A, B or neither.
