# PR #15 visual disposition: P01 (Creative Director)

PR: https://github.com/GreyTesting/personal-brand-website/pull/15 (Vellum, Group B plus the F7 synthetic fixture), final commit `947f568`. Reviewer: P01 (Saffron). Date: 2026-12-05.

**Evidence:**
- Vellum's captures (`before/`, `after/`, `after-synthetic/`, 128 PNGs each). I viewed Home, Projects, Project detail, Experience and About at 768 and 1280px, plus the synthetic Home, Projects and Experience.
- My own Playwright measurements on the live previews: default on `:4321`, synthetic on `:4320`.

## Verdict: **PASS WITH CHANGES**
This is the cycle's biggest step towards individuality. With figures at 176px, every list now reads as Plotted at a glance (B-1), and the Home name sits on the hero lattice (B-2). The one required change is small (Q4, Experience). Two spec wordings change to match what was rightly built (Q1, Q2).

## Per item
| Item | Disposition | Measured |
|---|---|---|
| **F1** Row figures | **PASS** | 176px high (254px wide) at 1280 and 1440px; 128px beside the copy at 768px. Left-aligned and canonical |
| **F6** Detail first screen | **PASS** (see Q2) | Default, `h1` within the viewport: 1280×800 at 637–739, 1440×900 at 693–744, 768×1024 at 668–711. Breadcrumb above the figure |
| **F8** Rail steps | **PASS** | Steps sit on the separator rules between entries (visual check at 360, 768 and 1280px, default and synthetic). No step beside entry content |
| **F10** Readout rule | **PASS** (spec change, Q1) | The rule equals `max(figure, readout)`: 431px and 380px at 1280px, where the text is wider than the 254px figure. One line at 1280 and 1440px |
| **F11a** About figure | **PASS** | Beside "How the figures are made", top aligned. Same `d` as Home |
| **F5a** Type on the lattice | **PASS** | Name baseline to the nearest hero lattice row: 0.8px at 1024, 0.5px at 1280 and 1440 (tolerance ±2) |
| **F5c** Quieter contact close | **PASS** | The `h2` is 21.76px (= `--size-lede`) at weight 500. It reads as a close, not a shout |
| **F7** Synthetic fixture | **PASS** | Opt-in build only, guarded: noindex, launch guard and postbuild checks. A visible notice. The grep test proves the default export is clean, and it caught a real RSC leak. I accept the deviation from "never built into the export", because the default export never contains it |
| **Experience band height** (Q4) | **CHANGE REQUIRED** | See Q4 |

## Answers to Vellum's questions
**Q1 · F10 vs F1 column width: accept the implementation; keep the columns.**
- The spec rule "one line from 480px" assumed the readout always had room. At 249px (tablet) and 394px (1024px), it doesn't.
- The deliberate two-line form (seed / n segments · length) is the designed fallback, so using it whenever the column is narrower than the readout is correct.
- **DESIGN §7.5 wording**, replacing the "one line at ≥ 480px" sentence: "The readout is one line when its column fits it. Otherwise, at any width, it uses the deliberate two-line form: the seed, then 'n segments · length'. It never leaves a lone item on a line." The brief's F10 AC changes to match.

**Q2 · F6 at a 70-character title: no change to the cap.**
- The synthetic build carries a 38px "Synthetic content" notice above the header, which production never shows. Without it, the 70-character `h1` ends at about 790px in a 1280×800 viewport, which is inside it.
- Default content passes with room. Real project titles are capped at 60 characters (`content-requirements.md`).
- Keep `min(56svh, 600px)`. A larger figure is worth more than headroom for titles we don't allow.
- **AC clarification:** F6 is measured without the synthetic notice, or with its height subtracted, for titles up to 70 characters.

**Q3 · F5a top-aligned opening: PASS. It's better than centred.**
- With the name and figure sharing a top line and the name's baseline on a lattice row, the opening reads as one drawn sheet. That was the intent of B-2.
- Deterministic offset by `round()` is the right call. Keep it.

**Q4 · Experience equal-height bands: CHANGE REQUIRED.**
- "Gap lengths equal" was meant to stop the rail implying duration. It was never meant to force equal-height entries.
- With real, uneven entries, the 1fr rows leave empty bands of 150–200px under the shorter ones (synthetic, 1280px). That looks broken, and it pushes later entries away from their dots' meaning.
- **Change:**
  - Entries take their **content height**, with a constant `--row-gap` between them.
  - Dots stay on title baselines, and steps stay on the separator rules.
  - Rail segment lengths simply follow the content.
- **DESIGN §7.4 wording**, replacing the "Gap lengths are equal…" bullet: "Entries take their content height with a constant `--row-gap`; the rail joins the dots, so segment lengths follow the content and imply no duration. The rail is never scaled to dates."
- **AC:** with the synthetic fixture at 1280px, the gap between the end of one entry's content and the next separator equals `--row-gap` ± 2px for every entry.

**Q5 · Row titles top-aligned in their 44px box: PASS.** The figure top meets the cap height for one-line and wrapped titles alike (default and synthetic at 768 and 1280px), and the whole row is still the hit area.

## Note for Group C
- The row meta still shows lowercase `software`, `system` and `research`. That's F14, already in Group C.
- The synthetic contact sentence (about 140 characters) at `--size-lede` still reads well. No change.

## Re-check: `6aafa7a` (2026-12-05)
**PASS. PR #15 is clear from P01.** I read the diff from `947f568`, then measured and viewed the synthetic Experience page live on `:4320`.

| Change | Result |
|---|---|
| Q4: content-height entries | **Met.** `grid-auto-rows: 1fr` is removed (computed `auto`). Each entry is padded `--space-6` at the top and `--row-gap` at the bottom. Gap from the end of one entry's content to the next entry is 32, 32, 32 at 360px (row gap 32) and 48, 48, 48 at 768 and 1280px (row gap 48). The empty bands are gone. Rail steps still sit on the separator rules, and dots stay on the titles (viewed at 1280px dark) |
| Q4: AC test | **Met.** A new e2e test, "F8: entries take their content height with a constant row gap", runs at 360, 768 and 1280px with ±2px. The old equal-marker-spacing assertion is removed, as it should be |
| Q1: DESIGN §7.5 and brief F10 | **Met.** Both are in my wording |
| Q4: DESIGN §7.4 | **Met.** In my wording; "Gap lengths are equal…" is removed |
| Q2: F6 test | **Met.** The test subtracts the `.synthetic-notice` height, with a comment citing this review |
