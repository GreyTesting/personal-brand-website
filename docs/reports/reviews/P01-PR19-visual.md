# PR #19 visual disposition: P01 (Creative Director)

PR: https://github.com/GreyTesting/personal-brand-website/pull/19 (Vellum, Group C polish), at `1ddb495`. Stacked on #15. Reviewer: P01 (Saffron). Date: 2026-12-05.

**Evidence:**
- Vellum's `after-c/` and `after-c-synthetic/` captures. I viewed Tools and Projects at 1280px, Writing (synthetic) and About at 360px, and the mobile menu at 360px in both themes against `after/`.
- My own Playwright measurements on the live previews: default on `:4322`, synthetic on `:4323`.

## Verdict: **PASS** (item 13, the OG images, is reviewed when it lands)
Group C does what polish should: nothing new to look at, and every rough edge from the Cycle 02.5 critique is gone. The type labels (F14) and the intros (F13) make the index pages read as edited, not generated.

| Item | Disposition | Measured |
|---|---|---|
| **F9** Tools index | **PASS** | The privacy sentence appears exactly once on `/tools/`, as the intro. Rows: Token inspector and Text to Base64, both built and linked. No Text hasher |
| **F12** Mobile menu | **PASS** | Close is `--ink` at rest (230, 228, 223 dark). It turns accent on hover, as every link does. The 1px rule, then Security and Colophon, then the theme control. Targets: Close 44×44, nav 320×56, Security 63×44, Colophon 75×44, theme labels ≥ 44×44. 0 animations. `overscroll-behavior: contain` |
| **F13** Index intros | **PASS** | One paragraph directly after the `h1` on `/projects/` and `/writing/`, with the exact placeholder text. The synthetic one-line intro reads well at 360px |
| **F14** Type labels | **PASS** | Software, System and Research in the row meta and the fact sheet. No lowercase value renders |
| **F15** Inline code | **PASS** | Colophon: 16.2px inside 18px prose = 0.9. The sample article has no inline code. Vellum's test covers the prose rule |
| **F16** Next links | **PASS** | "Next: Experience" (About) and "Next: Projects" (Experience), exactly, with no arrows |
| **F17** Home intrinsic size | **PASS** (on Vellum's test) | No visual change, as intended. CLS and scroll-jump are covered by Vellum's e2e test; I didn't measure them separately |
| **F18** Transitions | **PASS** | Nav links: `color`, `ease`, 0.1s (`--dur-state`). 0s under reduced motion |
| **Next article** | **PASS** | The gap from the end-figure readout to the "Next article" heading is 48px at 1280px |

## Craft notes (non-blocking)
- **Menu theme control:** at 360px the Dark, Light and System labels start about 4px right of Security and Colophon, because of the label's inner padding. Align the first label's text to the column edge, or accept it as is.
- **Pre-existing, not this PR:** on About at 360px, the figure readout starts about 87px in from the text column. If the figure is meant to span the column at mobile, the readout should start at the column edge (DESIGN §7.5, rule under the figure). Worth a look in the F11b work.

## Item 13 (to follow)
I'll review the per-project OG images when they land: composition at 1200×630, figure and name contrast, no metadata, and identical output across builds.

## Item 13 and note fixes: `e2b21db` (2026-12-05)
**Verdict: PASS. PR #19 is clear from P01**, with two small card refinements that may follow before launch.

**The two notes are fixed** (measured live on `:4322`, 360px):
- In the menu, the theme labels and Security now start at the same x (20px).
- On About, the readout now starts at the text column edge (20px).

**The OG cards** (`og/`: ledger-of-changes, paper-trail, quiet-hours; 1200×630):
- **On-brand.** Each card is the project's own figure and readout, with "Callum Grey" top left and the title bottom left, on `--bg` dark. That's the drawing's grammar and nothing else: no gradients, logos or stock imagery. The composition holds the left column as editorial space against the plotted sheet.
- **Honest.** Placeholder titles are never drawn, which is correct.
- **Wired.** `og:image` resolves per project (200, `image/png`).
- **Metadata.** Chunks are IHDR, pHYs, IDAT and IEND only. pHYs is pixel density, with nothing identifying. Acceptable.

**Refinements (non-blocking; before launch):**
1. **Draw the lattice crosses.** The cards show dots only. On the site, every fourth lattice point is a 7×7 cross (DESIGN §7.3), and that's part of the recognisable sheet. Use the same lattice as the row figure.
2. **No slug as a headline.** Until a title is approved, the large title slot shows the slug ("ledger-of-changes") in display type. It repeats the readout's seed and reads like a bug when shared. Until approval, leave the slot empty, or set "Projects" there. Once a title is approved, draw the approved title (at most 60 characters, which fits in two lines at this size).

## OG refinements: `feat/og-refinements` at `1ccfe3d` (2026-12-05)
**Verdict: PASS.** I viewed all four renders in `og-refined/` (three project cards and the site card).

- **Crosses:** present on every card, at every fourth lattice point, as on the site (DESIGN §7.3).
- **Title slot:** empty until approval. The slug now appears only in the readout, as the seed, which is where it belongs.
- **Site card gaining the crosses: intended. Confirmed.** The site card is the hero figure, and the hero lattice on Home has the crosses. The old dots-only card was the inconsistency. Every card now matches its figure on the site.
- **PNG chunks:** IHDR, pHYs, IDAT and IEND only, as before.

**Observation, no action:** with the title slot empty, the project cards' left half is bare apart from "Callum Grey". That's acceptable and honest while titles are unapproved; approved titles will fill it. Check one real card at Gate B.
