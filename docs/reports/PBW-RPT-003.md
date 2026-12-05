# PBW-RPT-003: Cycle 02 complete

**Overall status:** On track · **Date:** 2026-12-05 · **Main:** 5fc868f (PR #11) plus docs

**Executive summary**
The approved direction, B "Plotted", is now the site on `main`. All pages are built on a normative design system with a figure generator whose rules are tested. Every PR was reviewed by a reviewer from the other provider. Visual work passed P01's gate from rendered screenshots. All checks are green. One launch requirement is still open: mobile LCP is above 2.5 s on some routes (D-031), and P03 fixes it in Cycle 03.

## Delivered (all merged to main)
| PR | What | Review |
|---|---|---|
| #6 | `docs/DESIGN.md` as the normative Plotted system, plus the Cycle 02 brief (D-022 to D-029) | M00 |
| #7, #9 | Non-blocking bootstrap, compressed preview, `/insights` → `/writing` with 301s and fallbacks. Home LCP 3.99 → 2.10 s on the bare shell | P04 approve, with mutation-tested follow-ups |
| #8 | Plotted core: deterministic R1–R10 route generator (checked on 4,010 figures, no rule failures), tokens, OFL fonts, B1/B3 marks. D-030 fixed diagonal joins | P01 visual pass, P04 approve |
| #10 | About and Colophon draft copy: method copy only, everything personal stays `[PLACEHOLDER]` | M00 |
| #11 | Every page: Home, About, Experience, Projects with margin fact sheet, Tools, Writing, Contact, Colophon, Security, 404. Shell, theme, favicon set, OG image | P01 visual pass (after 6 fixes), P04 approve |

## Quality (verified by P04 at 64fc15d)
- **Tests:** 54 unit and 110 end-to-end tests pass, `npm audit` reports 0 vulnerabilities, and CI `quality` and `secrets` pass. The launch guard still fails closed while placeholders exist.
- **Accessibility:** axe reports 0 violations across 22 routes × 2 themes × 360/1280. One h1 per page. Keyboard and menu focus trap work. Reduced motion gives 0 animations. Every target is at least 44px. No overflow at 200% text.
- **Security:** CSP unchanged with no `unsafe-inline`. 0 CSP violations, 0 third-party requests and 0 console errors. The tools are client-only, decode-only and limited. No trackers.
- **Performance:** route JS is at most 155.6 KB gzip (5% headroom under the 160 KiB cap) and CLS is 0. LCP (Lighthouse 12.8.2, mobile, median): Home 1.7 s (bimodal), project detail 2.66 s, **target 2.5 s**. The cause is the synchronous pre-paint theme script (about 300 ms) plus CSS growth. Accepted for this merge only; it remains a Gate B requirement (D-031).

## Cycle 03 backlog
1. **P03:** LCP under 2.5 s on every route, using a CSP-safe theme approach and a critical CSS split, measured over 5+ runs. Then de-duplicate the Writing rename map (`_redirects` vs `writing-redirects.mjs`). Then the site origin for `og:image` and canonical URLs (currently `example.com`).
2. **P02:** "Next article" spacing (`--space-7`). Watch the JS headroom.
3. **P01:** decide at review whether row lattice dots should be 1.5px.
4. **P04:** a full assurance pass (Cycle 04 scope) after Cycle 03.

## Owner items (no action needed until Gate B unless you want to)
- **Content:** every personal statement is a placeholder. You'll need to supply or approve the real profile, experience, projects and articles, plus the About and Colophon wording.
- **Trademark check** of the B1 and B3 monograms before launch (D-027).
- **Domain:** `callumgrey.dev` is the planning assumption only. No purchase has been made.
- **Approvals hygiene:** Lathe's Codex session holds a persistent "always run `set -e …`" approval that M00 did not grant. Keep or revoke it at your discretion.
- **Codex usage limit:** it was hit once, causing about a 2.5 h pause. No credits were purchased.

## Preview
Local only, served from `main` on this Mac: http://127.0.0.1:4300. There is no public URL, because hosting and launch need your approval.
