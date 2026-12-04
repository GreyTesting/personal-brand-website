# P04 review: PR #8, Plotted core (phase 1)

- **Reviewer:** P04 Lantern (Claude Code). The PR was built by Lathe (Codex), so this review is cross-provider and independent.
- **Commit reviewed:** `63f640a03397a64947179c432e3cc39c511004dd` (`feat/plotted-core`), compared with `origin/main`.
- **Where I reviewed it:** a throwaway detached worktree at `/private/tmp/claude-501/s/704370562701/scratchpad/pr8.*`, removed afterwards with `git worktree remove`.
- **Date:** 2026-12-04
- **Verdict:** **APPROVE.** No blockers. There are two Low items for phase 2 and four Nits.

## Commands run (macOS on an Apple M2, Node v22.17.0)

| Command | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run build` | exit 0 |
| `npm run lint` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm test` | exit 0; 6 files, 49 tests passed (799 ms) |
| `PORT=4421 npm run test:e2e` | exit 0; 38 passed |
| `npm audit --audit-level=high` | found 0 vulnerabilities |
| `gh pr checks 8` | `secrets` passed. `quality` was pending at first; `gh run view 47412163726` then showed the `quality` job `completed / success`. |

## 1. Generator (`src/lib/plot.ts`, `src/lib/plot-search.ts`)

**Pure and deterministic.**
- The generator has no I/O, no globals, no `Date` or `Math.random`.
- The seed goes through FNV-1a over UTF-16 code units into Mulberry32, as DESIGN §7.2 requires.
- The output is typed (`Plot`, `Point`, `PlotKind` are readonly).
- The tests confirm byte-identical paths for every repeated seed and kind, and three distinct project paths.

**Bounded.**
- `buildRoute` loops at most `target` times (≤ 13).
- Candidate generation is limited to 8 directions × the lattice size.
- `findValidPlot` makes at most 9 seeds × 400 attempts = 3,600 tries and then throws, so the build fails, as §7.2 requires. The test asserts exactly 3,600 calls before the throw, and confirms that the `~n` suffix is reported.

**Fast.** My own benchmark ran 10,000 fresh seeds per lattice outside the repo, using `node --experimental-strip-types`:

| Lattice | Median | p99 | Max | Seeds needing a `~n` suffix | Failures |
|---|---|---|---|---|---|
| hero 16×9 | 0.06 ms | 0.33 ms | 3.7 ms | 0 | 0 |
| item 12×8 | 0.04 ms | 0.21 ms | 0.7 ms | 0 | 0 |

Edge seeds (an empty string, 10,000 characters, astral and NUL characters) all succeeded in 0.2 ms in total.

**The rules are enforced as written.** I checked each rule in the source:

| Rule | Where it is enforced |
|---|---|
| R1 frame margin | `withinFrame`: 1 ≤ x < C |
| R2 turns | `canFollow`: turn of 1 or 2 octants; the first run is orthogonal |
| R3 diagonals | chamfer (L = 1) or cut (L ≥ 3); `hasCut` limits it to one cut |
| R4 diagonal budget | ≤ 30% of length |
| R5 orthogonal runs | 2 ≤ L ≤ ⌊0.75 C⌋ or ⌊0.75 R⌋ |
| R6 run count | the lattice's `minRuns` to `maxRuns` |
| R7 clearance | segment intersection against every non-adjacent run, including collinear touching |
| R8 ends | orthogonal start and finish, start-to-end distance ≥ 0.4 C |
| R9 balance | bounding box on the inner width and height, length-weighted centroid |
| R10 density | 1.2 to 2.2 × (C + R) |

Runs are maximal, because a 0° continuation is forbidden. The whole route is re-validated with `canExtend` before any plot is accepted.

**The tests encode R1–R10 independently.**
- `tests/unit/plot.test.ts` re-derives every metric from the output `points`: runs, cosines between turns, half-cell clearance, centroid, length. It does not reuse any generator internals.
- It checks 2,009 seeds at both canonical lattices.

**Mutation testing.** I made six single-rule mutations in the throwaway worktree, ran `vitest run tests/unit/plot.test.ts` for each, then restored the file. **All six were caught by exactly the right rule test:**

| Mutation | Test that failed |
|---|---|
| Allow 135° turns | R2 |
| Allow more than one cut | R3 |
| Allow L = 2 diagonals | R3 |
| Drop the R7 clearance check | R7 |
| Drop the centroid lower bound | R9 |
| Raise the density cap to 3.0 | R10 |

## 2. Fonts

- **Licences.** `public/fonts/hanken-grotesk-OFL.txt` and `martian-mono-OFL.txt` are present: SIL OFL 1.1, crediting "The Hanken Grotesk Project Authors" and "The Martian Mono Project Authors".
- **Files.** Self-hosted Latin variable WOFF2:
  - Hanken Grotesk: 34,704 B, version 3.013, `wght` axis, 268 glyphs.
  - Martian Mono: 38,492 B, version 1.000, `wght` and `wdth` axes, 276 glyphs.

  I read these values from the name and fvar tables with fontTools. Both sizes are reasonable.
- **Same files as Gate A.** SHA-256 of each file matches the Gate A Concept B files exactly:
  - `e9201edd…b4a9d5`
  - `f9c1655c…f7d732`
- **No runtime fetch.** `@font-face` uses only `url("/fonts/…")` with `font-display: swap`, plus metric-adjusted `local()` fallbacks. There are no third-party URLs anywhere in the diff.
- **Provenance gap (L2).** The only in-repo record is a CSS comment ("Google Fonts Latin build v12 / v6"). No source URL or checksum is recorded.

## 3. Tokens

- **Values.** `src/styles/plotted-tokens.css` matches the DESIGN.md §3 hex values for both themes.
- **Theme switching.** Dark is the default. Light applies via `[data-theme="light"]`, or via `prefers-color-scheme: light` when no theme is set.
- **Contrast.** I computed the WCAG ratios myself, and they agree with DESIGN.md's table:

| Pair | Dark | Light | Required |
|---|---|---|---|
| ink on bg / surface | 13.44 / 12.10 | 14.67 / 13.39 | 4.5 |
| ink-2 on bg / surface | 6.99 / 6.29 | 6.46 / 5.90 | 4.5 |
| accent on bg / surface | 7.70 / 6.93 | 5.44 / 4.96 | 4.5 |
| error on bg / surface | 7.04 / 6.33 | 5.71 / 5.21 | 4.5 |
| on-accent on accent | 7.70 | 5.44 | 4.5 |
| ui-border on bg / surface | 3.79 / 3.41 | 3.33 / 3.04 | 3 (non-text) |
| figure on bg / surface | 5.52 / 4.97 | 4.11 / 3.75 | 3 (graphics) |
| lattice / rule | 2.62 | 2.21 | decorative only, per DESIGN |

All text pairs pass AA, and all non-text UI pairs pass 3:1. The tightest margin is light `ui-border` on `surface` at 3.04.

## 4. SVG marks

- `public/plotted.svg` (B1 favicon) is a 16×16 `crispEdges` path with a baked `#1A1C1F` background, as the brief requires.
- `public/plotted-mark.svg` (B3) uses `currentColor` and has a `<title>`.
- Neither file has `<script>`, `href`, `xlink`, external references or event attributes.
- **Legibility.** I rendered the favicon at 16 and 32 px on `#DEE1E6` and `#202124` tab strips with Playwright (the screenshot is kept outside the repo). It was legible in all four cases.
- **Not yet wired.** The favicon is not in the layout, and the tokens CSS is not imported. That is expected under the phase 1 scope rule (L1).

## 5. Scope

- `git diff --stat origin/main...HEAD` touches only:
  - `public/fonts/*`
  - `public/plotted*.svg`
  - `src/lib/plot*.ts`
  - `src/styles/plotted-tokens.css`
  - `tests/unit/plot.test.ts`
- Nothing changes in `scripts/`, `public/_headers`, `public/_redirects`, `src/app/` (routes), `package.json` or `package-lock.json`.
- No new dependencies, and `npm audit` reports 0.

## Findings

**Critical / High / Medium:** none.

**Low**
- **L1. Favicon deliverables are incomplete against cycle-02-brief §F.**
  - **Evidence:** §F and DESIGN.md §4 ask for `icon.svg`, a 32px PNG and a 180px `apple-touch-icon` with 20px padding. This PR ships only the SVG (`public/plotted.svg`), and nothing wires it yet.
  - **Fix (phase 2):** add the two PNGs, wire them as `icon` / `apple-icon` in the layout or with App Router file conventions, and capture the §F.1 tab-strip screenshot.
  - **Also:** `plotted-mark.svg` uses `currentColor`, which resolves to black if it is used as `<img>`. Inline it in the header so it takes `--ink`.
- **L2. Font provenance is not recorded beyond a CSS comment.**
  - **Fix:** add the upstream download URLs, versions, and these SHA-256 values to `docs/SKILLS.md` (or a `public/fonts/README.md`), alongside the colophon in phase 2:
    - `hanken-grotesk-latin.woff2`: `e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5`
    - `martian-mono-latin.woff2`: `f9c1655c2c9d1ed5bb8b301a57d1169a1123ffef1a588dc50a7a487810f7d732`

**Nit**
- `findValidPlot(seed, kind: string, …)` could take `PlotKind`, so the error message can't drift.
- The rule suite runs the `hero` and `detail` kinds. `row` and `end` reuse the item lattice, which is asserted for the fixture seeds and by a single `row`-equals-`detail` equality. That is adequate; a one-line loop over all four kinds would make it explicit.
- Phase 1 ships the WOFF2 files to `out/fonts/` while nothing references them yet. That is harmless and resolves in phase 2.
- Under Cloudflare's preview header policy, `/fonts/*` gets no immutable cache rule. Consider `Cache-Control: public, max-age=31536000, immutable` for `/fonts/*` when `_headers` is next touched; that file is out of scope for phase 1.
