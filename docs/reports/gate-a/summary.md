# Gate A: reconciled scores

Compiled by M00 on 2026-12-04, under rubric §4 and §6 (`docs/brand/critique-rubric.md`). P01 sheets: `reviews/P01-critique.md`. P04 sheets: `reviews/P04-A.md` (Ward, Codex), `reviews/P04-B.md` (Lantern, Claude) and `reviews/P04-C.md` (Ward, Codex). Every reviewer scored independently. No reviewer assessed a concept built by its own provider.

Deviation from rubric §6.2: M00 compiled this summary instead of P01, to keep a neutral compiler given P01's declared bias as the author of all three briefs.

## Reconciled scores

Rule: the mean of P01 and P04, rounded to the nearest 0.5. P04's score is authoritative for accessibility, responsiveness and performance. Where the two scores are 2 or more apart, the lower one stands.

| Criterion (weight) | A "Margin" | B "Plotted" | C "Grey Scale" |
|---|---|---|---|
| Originality (20) | 2 (P01 2 / P04 4, lower stands) | 4 | 4 |
| Credibility (15) | 4 | 4 | 3.5 |
| Visual craft (15) | 3.5 | 4 | 3.5 |
| Accessibility (15, P04) | 3 | 4 | 4 |
| Responsiveness (10, P04) | 2 | 4 | 4 |
| Performance (10, P04) | 1 | 1 | 1 |
| Extensibility (5) | 4 | 4.5 | 4 |
| Fidelity to brief (10) | 3.5 | 4 | 4.5 |
| **Weighted total / 100** | **56.5** | **74.5** | **72.0** |
| Blockers | None | None | None |

**Result: a TIE between B and C.** B leads by 2.5 points, under the 5-point tie threshold (rubric §4). Both go to the owner. Originality, the tie-breaker, is level at 4 each. A is shown for completeness but is not recommended.

### Performance caveat
All three concepts score 1 for performance. Lantern traced the cause mainly to the shared platform: about 20 render-blocking extracted bootstrap scripts, served uncompressed by the local preview. The bare platform shell measures a median LCP of 4.05 s under the same conditions. So performance doesn't separate the concepts, and P03 will fix it in Cycle 02. Relative median LCP on the home page (Lighthouse 12.8.2, mobile, simulated throttling, 3 runs): C 4.90 s · B 5.55 s · A 5.83 s. Font payload: B about 74 KB · C about 83 KB · A about 307 KB.

### Disagreements of 2 or more points (rubric §6.3)
- **A, Originality:** P01 2 vs P04 4. P01: "reads as a premium blog theme". P04: "reading column and aligned references make Home recognisable". The lower score (2) stands. M00's own view of the rendered page agrees with P01.
- **A, Responsiveness:** P01 4 (provisional) vs P04 2 (authoritative). Project links overflow to 387 px at 360 px with 200% text.
- **B and C, Performance:** P01 3 (provisional) vs P04 1 (authoritative). See the caveat above.

## Screenshots (home page, leading theme)
| | Desktop 1440 | Mobile 360 |
|---|---|---|
| A "Margin" | ![A desktop](screens/a-home-1440.png) | ![A mobile](screens/a-home-360.png) |
| B "Plotted" | ![B desktop](screens/b-home-1440.png) | ![B mobile](screens/b-home-360.png) |
| C "Grey Scale" | ![C desktop](screens/c-home-1440.png) | ![C mobile](screens/c-home-360.png) |

All other evidence is kept locally, outside the repo (reviews/p01, reviews/p04), to keep the repository lean.
