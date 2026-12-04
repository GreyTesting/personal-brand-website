# PR #8 visual gate: P01 (Creative Director)

PR: https://github.com/GreyTesting/personal-brand-website/pull/8 ("Add the Plotted design foundations and route grammar")
Branch `feat/plotted-core` at `63f640a`, built by Lathe (Codex). Reviewer: P01 (Saffron). Date: 2026-12-04.
Standard: `docs/DESIGN.md` §3, §4 and §7, and `docs/brand/cycle-02-brief.md` items A and F.

## Verdict: **CHANGES REQUIRED** (one small generator change)
The generator implements R1–R10 correctly, the readouts are truthful, the tokens match, and the marks work. The figures are now composed and deliberate. The lightning bolts are gone.

One recurring shape still undermines that. **A diagonal run joined directly to another diagonal run** (a chamfer into a chamfer, or a chamfer into the cut) makes pointed **peaks, V-notches and arrowheads**. It appears in about 23% of figures (457 of 2,009 detail figures), including the fixture `paper-trail`. It reintroduces exactly the "arrow" reading the route grammar was meant to remove.

The fix is one line and costs nothing in validity (see "Required change"). Everything else is non-blocking.

## Method
- **Throwaway worktree.** I created one outside the repo with `git worktree add` at `origin/feat/plotted-core`, then ran `npm ci`. I didn't edit Lathe's branch, and I have since removed the worktree.
- **Generator run unmodified.** I copied `src/lib/plot.ts` and `src/lib/plot-search.ts` to scratch. The only edit was the import extension (`./plot-search` → `./plot-search.ts`) so Node 22's `--experimental-strip-types` could run them.
- **Seeds.** `plotFromSeed` ran for the 9 real seeds (`callum-grey`, `ledger-of-changes`, `quiet-hours`, `paper-trail`, `token-inspector`, `text-hasher`, `threat-models-for-small-teams`, `boring-infrastructure`, `reading-logs`) and for 2,000 generated seeds (`item-0` … `item-1999`). Each got the detail kind, and the hero kind for `callum-grey` and every `item-*`. That is **4,010 figures**, generated in 329ms in total.
- **Independent rule check.** I re-checked every figure against R1–R10 with my own checker (the Cycle 02 reference, written separately from Lathe's code), and recomputed the segment count and route length from the points.
- **Contact sheets.** I drew sheets to DESIGN.md §7.3: 1.5px non-scaling route, 3px pen dots, lattice ticks, readout on a rule. Sizes were from DESIGN.md §6 and §7.1:
  - Desktop: hero at 600px (columns 9–16 of 1280), detail figures, and row size at 96px high.
  - Mobile: hero and detail full-bleed at 360px, rows at 320px.
  - Both themes.
  - Rendered in headless Chrome and **viewed before judging**. 4 PNGs saved, metadata-free (IHDR, IDAT and IEND chunks only).
- **Marks.** I rendered `public/plotted.svg` (favicon) at 16 and 32px on light (`#DEE1E6`) and dark (`#202124`) tab strips, and `public/plotted-mark.svg` (B3) at 24px in a header context, both at 1× and 2×.
- **Unit tests.** `npx vitest run tests/unit/plot.test.ts` gave 15 passed.

## Findings

### 1. Rule conformance and truthfulness: PASS
- **R1–R10:** 0 failures in 4,010 figures in my independent check.
- **Fallback seeds:** 0 figures needed a `~n` fallback, so the effective seed equals the seed in every case.
- **Readouts:** segments equal the merged runs and the length matches to 0.05 in **4,010 of 4,010**, so the readout is truthful. There are 0 collinear joins: runs are merged by construction, because the code forbids 0° turns.
- **Segment counts:**
  - Detail: 5 to 11, median 8.
  - Hero: 7 to 13, median 10.
- **Repetition:** 5 pairs of translation-identical detail figures among 2,009 seeds (for example `item-34` and `item-1060`). No fixture seed collides with any other seed. This is acceptable at this scale.

### 2. Composition (judged from the rendered sheets)
- **Good:**
  - Orthogonal-first routes with small chamfers.
  - A settled finish, balanced in the frame, with 1-cell clearance.
  - The figures share one language with the B2 and B3 marks.
  - `callum-grey` (hero) is a strong, deliberate spiral with two chamfers. It is a fine owner figure.
  - Mobile full-bleed sizes stay legible: the ticks and dots hold at 360px.
- **Blocking: diagonal-to-diagonal joins.** DESIGN.md R2 allows any 45° or 90° turn, and `canFollow` follows that literally. So a 1-cell chamfer can turn 90° into another diagonal, which makes a peak or notch: a "roof", "<" or ">".
  - Seen in `paper-trail` (fixture), `item-0`, `item-1`, `item-18`, `item-27`, `item-30`, `item-44` and `item-47` (detail), and in the heroes for `item-0`, `item-2` and `item-11`.
  - These read as arrowheads and spikes, not plotted chamfers.
  - My Cycle 02 reference implementation never produced them, because a diagonal always returned to an orthogonal run. The written rule did not say so. **That is my spec gap, not an implementation error.**
- **Non-blocking observations:**
  - **"Paperclip" hairpins.** Five-run figures, about 4% of detail figures (`quiet-hours` among them), are a single long hairpin: deliberate but plain.
  - **Wedges from long cuts.** A long cut (up to 6 cells at 12 × 8) occasionally makes a large wedge (for example `item-40`). It is acceptable.
  - **Readout wrapping.** The longest readout (`threat-models-for-small-teams`) wraps at the 380px detail width. That is for the page implementation (brief E2), not this PR.

### 3. Marks in situ: PASS
- **Favicon (`public/plotted.svg`, B1 with a baked-in `#1A1C1F` background):**
  - Legible at 16 and 32px on both the light and the dark tab strip, at 1× and 2×.
  - The G's inner geometry differs from `docs/brand/monogram/b1-native-grid.svg` by one pixel (a filled cell at 12–13, 10–11 in the lower counter). The difference is invisible in the renders, so it is accepted.
  - No colour-scheme media query is inside the SVG, which is correct (D-027).
- **Header (`public/plotted-mark.svg`, B3 at 24px):**
  - Crisp at 2×.
  - At 1× the edges are slightly soft, because the 64-unit artwork puts 6-unit strokes at 2.25px. Non-blocking (see the optional changes).
- **Not in this PR:** the 32px PNG, the 180px `apple-touch-icon` and the Open Graph image (brief F). I assume they come with the page work; please confirm.

### 4. Tokens: PASS
- **Colour:** all 20 colour values in `src/styles/plotted-tokens.css` exactly match DESIGN.md §3.1 (checked programmatically). Recomputed ratios equal the spec:
  - Dark: ink 13.44, ink-2 6.99, accent 7.70, error 7.04, ui-border 3.79.
  - Light: ink 14.67, ink-2 6.46, accent 5.44 (4.96 on surface), error 5.71, ui-border 3.04 on surface.
- **Type, space and motion:**
  - The type scale, line heights, tracking, weights and data width match §3.2, including the new `--size-lede`.
  - Spacing 1–10, the section and row gaps (including their mobile values), the 1024 and 768px column changes, `--radius-control` and the motion tokens all match §3.3 and §3.4.
- **Not in this PR:** the `::selection`, `caret-color`, scrollbar and `theme-color` rules from §3.1 are not in the tokens file. Expected with the page shell; please confirm.

## Required change (blocking)
In `src/lib/plot.ts`, `canFollow`: **a diagonal run must be preceded and followed by an orthogonal run.** Chamfers and the cut only ever join orthogonal runs.

```ts
function canFollow(direction: number, previous: Run | undefined) {
  if (!previous) return !isDiagonal(direction);
  if (isDiagonal(direction) && isDiagonal(previous.direction)) return false; // new
  const difference = Math.abs(direction - previous.direction);
  const turn = Math.min(difference, 8 - difference);
  return turn === 1 || turn === 2;
}
```

Add a unit assertion: no two consecutive runs are both diagonal, over the fixture seeds and the 2,000 generated seeds.

**I verified this change on my scratch copy, not on Lathe's branch.**
- Across the same 4,010 figures: R1–R10 failures **0**, `~n` fallbacks **0**, diagonal-to-diagonal joins **959 → 0**.
- Five-run detail figures go from 83 to 94 (no material change).
- See `pr8/pr8-diag-join-before-after.png`: every affected seed becomes a clean chamfered route.
- **Side effect:** the change alters candidate lists, so most figures, including the fixture figures, will differ from the current ones. Any snapshot or golden values need regenerating. That is acceptable before launch.

**Spec follow-up (mine):** I will amend DESIGN.md R2 to read "consecutive runs differ by 45° or 90°, **and a diagonal run is always joined to orthogonal runs on both sides**", so the spec and the code agree. I'll do this in a small PR once M00 agrees, or Lathe may include it in PR #8.

## Optional changes (non-blocking; P01 recommendation)
1. **Header mark at 1×:** use a pixel-snapped 24px variant of B3, redrawn on a 24-unit grid with a 2px stroke and integer coordinates. Keep the 64-unit artwork for large uses.
2. **Hairpins:** raise the detail `minRuns` from 5 to 6, to reduce the plain "paperclip" figures. Re-check pass rates if changed.
3. **Long cut:** cap its length at `min(C, R) − 4` (4 cells at 12 × 8, 5 at 16 × 9) instead of `− 2`, to avoid occasional large wedges. Re-check pass rates if changed.
4. **Uniqueness test:** add a test that the fixture figures are pairwise distinct after translation.

## Evidence (`docs/reports/reviews/pr8/`)
1. `pr8-fixture-desktop-dark.png`: all 9 real seeds as submitted. Hero at desktop width, detail figures, and the row-size strip.
2. `pr8-random-48-both-themes.png`: `item-0` … `item-47`, 24 in dark and 24 in light, as submitted.
3. `pr8-diag-join-before-after.png`: the affected seeds as submitted vs with the required change, at detail size (dark) and hero size (light).
4. `pr8-marks-in-situ.png`: the B1 favicon (PR vs reference) at 16 and 32px on light and dark tab strips, and the B3 header at 24px in both themes, at 1× (enlarged 2×) and 2×.

I also viewed a mobile sheet (360px full-bleed hero and detail, 320px rows, light) but didn't save it, to stay within 4 PNGs. It showed no issue beyond those above.

## Re-check: `5816e82` (2026-12-04)

**Verdict: PASS.** The blocking finding is resolved.

**What changed since `63f640a`:**
- `canFollow` now refuses diagonal-to-diagonal joins. The line is identical to the required change.
- A new unit test checks it.
- DESIGN.md R2 is amended to "every diagonal run is preceded and followed by an orthogonal run".
- D-030 is recorded in DECISIONS.md.
- Nothing else changed in `src/` (`git diff 63f640a --stat`: 4 files, +14 −1).

**Method:** a new throwaway worktree at `origin/feat/plotted-core`, `npm ci`, and the same unmodified-generator run as before. 4,010 figures: the 9 real seeds plus `item-0` … `item-1999`, at detail size, and at hero size for `callum-grey` and every `item-*`.

**Results:**

| Check | Result |
|---|---|
| R1–R10 failures (independent checker) | **0** of 4,010 |
| Diagonal-to-diagonal joins | **0** (was 959) |
| `~n` fallbacks | **0** |
| Readout (segments, length) mismatches | **0** |
| Output identical to my verified scratch fix | 4,010 of 4,010 paths |
| `npx vitest run tests/unit/plot.test.ts` | 16 passed (was 15) |

**Visual:** I rendered and viewed all 9 real seeds in both themes.
- `paper-trail` is now a composed inward spiral with one chamfer (7 segments, 29.4 u), with no peaks or notches.
- `callum-grey` (hero) is unchanged.
- The other real figures are orthogonal-first with clean chamfers. `quiet-hours` is no longer a plain hairpin.
- No new PNG was saved; the report keeps its 4.

The optional items (pixel-snapped 24px B3, detail `minRuns` 6, long-cut cap, fixture-uniqueness test) are in Lathe's phase 2 brief, per M00. I removed the throwaway worktree after the check.
