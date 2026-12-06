# PBW-RPT-006 · Cycle 04 milestone report (pre-Gate B refinement)

- **Author:** M00 Maestro. **Date:** 2026-12-06. **Main at:** b88b1da.
- **Authorisation:**
  - Owner decisions (2026-12-05): F11b variant B (D-034); token-warning wording confirmed (D-035); no domain purchase (D-036).
  - The owner's "continue" was taken as the Cycle 04 go, for the Minor items in PBW-RPT-005 §10 only.

## 1. Summary
Every Cycle 04 item in scope is merged, each after independent review at its final commit:
- the About construction view;
- all of Kestrel's Minor Cycle 03 findings (N1–N6);
- the F7 row-state gate;
- the follow-ups from the F11b review.

Nothing was launched, bought or published, and no content was invented. The token-warning wording is unchanged.

## 2. Merged work
| PR | Work | Implementer | P01 | P04 Lantern | Cross-provider (Keel, Codex) |
|---|---|---|---|---|---|
| #23 | DESIGN §7.3 About-only construction exception | Saffron | author | approve | — (docs) |
| #24 | F11b B: About figure as a working drawing; PR #18 closed unmerged | Vellum (port of Lathe's experiment) | pass after C1–C5 | approve (L1, L2 → #28) | approve (8bfaf13 and delta b155103) |
| #25 | content-fixture "on this page" | Saffron | author | — (M00 review, one line) | — |
| #26 | DESIGN: N2–N5, readout wrapping at 200% text, pen-label threshold, placeholder link states | Saffron | author | approve | — (docs) |
| #27 | N1: figures plot when reached, not unseen. N6: readout font on page load. Print fix (P04 L1). tools.css comment nit | Ember | pass (motion timing) | approve at bcef6ea | approve: JS at 381958a. The CSS/test delta was not cross-checked |
| #28 | 200%-text readout wrapping, pen labels at 320px, N2 quieter Home notes, N3–N5 project-detail readout, F7 row states | Vellum | pass after C1–C3 | approve (0 findings) | approve: tests and construction code |

Review records are in `docs/reports/reviews/`:
- P01: PR24, PR27, PR28
- P04: PR24, PR27, PR28
- P03X: PR24, PR27, PR28

The P01 decisions are in `docs/reports/cycle-04/p01-decisions.md`.

## 3. What changed for a reader
- **About:** the figure is a labelled working drawing (frame, joints, run numbers, two-line construction readout, plus a "How this figure was built" list). Below 1024px the method text comes first.
- **Figures below the fold** now plot when the reader reaches them (half visible), instead of finishing unseen. Reduced motion still has zero animation. Print always shows the figure.
- **Home token preview:** the notes are quieter (ink-2, small, after the panels). The wording is the owner-confirmed text.
- **Project detail:** the readout rule matches the figure or text width, there is clear space above the title, and the figure cap is min(52svh, 600px). Row readouts are always two lines.
- **Rows:** hover is an underline only and active is the accent colour. Placeholder rows behave like links.
- **Enlarged text (200%):** readouts wrap only at group boundaries, with no stray "·" and no overflow.

## 4. Quality and performance (P04, final commits)
| Check | Result |
|---|---|
| Build, lint, typecheck | pass |
| Unit tests | 97 passed |
| End-to-end tests | 189 passed, 0 failed |
| npm audit | 0 vulnerabilities |
| CI (quality, secrets, lighthouse) | green on every PR |
| axe | 0 violations |
| CSP violations | 0 |
| Off-origin requests | 0 |
| Animations under reduced motion | 0 |
| Hosted LHCI LCP | Home 970 ms, project 962 ms |
| JS gzip: Home | 157,729 B of 163,840 B (3.7% headroom, below the 5% watch line) |
| JS gzip: /about/ | about 154.9 KB |
| Figure integrity | 80,072 generated plots identical; 23–24 drawings on the other pages identical to main |

## 5. Open items
- **P04 nit:** the construction readout still uses `@container 41ch`, while §7.5 now specifies rem. It works today; align it later.
- **JS headroom (3.7% on Home):** new features must stay small, or the budget must be revisited.
- **Cross-provider coverage:** Keel reviewed the code and tests of #24, #27 and #28. #27's CSS print delta and the docs PRs were reviewed by Claude only. Codex weekly allowance is about 5–6%.
- **Dependabot #1:** the moderate dev-only `glob` advisory in `tools/lhci` is accepted and monitored.
- **D-027:** the trademark similarity check on the marks is still owed before launch.
- No Kestrel closing critique was run this cycle; the scope was Kestrel's own Minor findings.

## 6. Owner decisions needed before Gate B
1. **Content:** supply the items in `docs/brand/content-requirements.md`. All personal copy remains placeholder.
2. **Hosting:** choose the host, so the pre-launch review can run on a real preview (P03 recommended Cloudflare Pages, D-103; free tier). Under D-036 the preview uses its own address.
3. **Kestrel's Material ideas** (optional): give About's first screen a figure back, and carry the lattice into type on the figure-free pages.

## 7. Proposed Cycle 05
Start real-content integration page by page as content arrives, with P01 gates. Then deploy a hosted preview (after the hosting decision), run the pre-launch review (P04 plus cross-provider), complete the trademark check, and align the 41ch nit.

## Addendum (2026-12-06): owner decisions after this report
- **D-037: hosting is Cloudflare Pages (free plan).** Preparation is merged in PR #29 (Ember):
  - On Cloudflare, the site names its own `*.pages.dev` address, never `callumgrey.dev`.
  - Non-launch builds send `X-Robots-Tag: noindex`.
  - `docs/DEPLOY.md` holds the owner's setup guide.
  - Reviews: P04 Lantern approved at b846e24 (L1, L2 and the nits closed); P03X Keel approved the code at 547941e.
- **D-038:** Kestrel's Material ideas are declined.
- **D-039: deployment is on hold at the owner's request.** No Cloudflare project exists and nothing is deployed. No domain will be bought (D-036). The setup in `docs/DEPLOY.md` waits for the owner's go. Until then the pre-launch review cannot run on a hosted preview.

**Remaining before Gate B:**
- the owner's content (`docs/brand/content-requirements.md`);
- the owner's go to deploy the free `*.pages.dev` preview;
- then the pre-launch review and the trademark check (D-027).
