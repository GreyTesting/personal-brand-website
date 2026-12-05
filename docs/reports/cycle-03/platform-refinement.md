# Cycle 03 platform refinement (Group D)

Ember (P02), branch `fix/cycle-03-platform` from `main` at `628780d`. Measured on 5 December 2026.

## 1. LCP under D-032

**Hosted LHCI** (Lighthouse 13.6.0, simulated mobile throttling, 5 runs, median, GitHub-hosted Chrome 158):

| Run | Home | `/projects/ledger-of-changes/` |
|---|---:|---:|
| `main` 628780d ([run 47518402085](https://github.com/GreyTesting/personal-brand-website/actions/runs/47518402085)) | 993 ms | 983 ms |
| PR #14 5f2d45d ([run 47518905924](https://github.com/GreyTesting/personal-brand-website/actions/runs/47518905924)) | 979 ms | 970 ms |

**Applied-throttling cross-check**:
- **Setup:** local, Lighthouse 13.6.0 from the `tools/lhci` lockfile, installed in a scratch directory outside the repo. Chrome for Testing 159, mobile, `--throttling-method=devtools`, 5 runs, median. The build was `main` 628780d, served by `npm start` on loopback.
- **Note:** in every run, LCP equals FCP. The LCP element is the opening intro paragraph.

| Case | Runs (ms) | Median |
|---|---|---:|
| Home, devtools | 1,772 · 2,164 · 1,975 · 1,475 · 2,140 | **1,975 ms** |
| Project, devtools | 1,801 · 1,599 · 1,856 · 1,926 · 1,777 | **1,801 ms** |
| Home, simulate (same machine) | 973 · 999 · 912 · 910 · 953 | 953 ms |
| Home, devtools, `plotted-theme.js` blocked | 1,524 · 1,483 · 1,456 · 1,660 · 1,585 | 1,524 ms |

### Re-assessing the theme script and CSS
- **Simulated (hosted).** Lighthouse's render-blocking insight lists the CSS (8,480 B transferred) and `plotted-theme.js` (1,439 B). Together they are estimated at 50 ms of LCP, which is 2% of the 2.5 s budget.
- **Applied throttling.** Blocking the theme script lowers the median by about 450 ms (1,975 to 1,524 ms). Devtools throttling adds a full round trip to each request, and the theme script is a separate parser-blocking request. The CSS cannot be removed for an ablation. Its 8.5 KB transfer is one request on the same round trip.
- **Verdict: no change.** Home meets 2.5 s on both bases: 993 ms hosted and 1,975 ms applied, about 525 ms inside the limit on the slower basis.
  - The theme script must run before first paint to avoid a theme flash (DESIGN §8).
  - Removing its round trip would mean inlining it. That needs a CSP script hash, which is a CSP change for owner and M00 approval.
  - I recommend keeping the current design and re-measuring on the deployed preview at Gate B, as D-032 requires.
- **Variance.** The local applied median (1,975 ms) is higher than P04's 1.5 s from 4 December. Runs ranged from 1,475 to 2,164 ms on a shared machine, so treat the local figure as a cross-check only. D-032 makes the hosted job the basis.

## 2. Rename-map duplication
- **One source.** `src/content/writing-renames.json` now holds the legacy section and the renamed slugs. It drives the legacy fallback pages (`scripts/writing-redirects.mjs`), the alias routes (`writingAliases`) and the redirect e2e test.
- **Parity test.** `tests/unit/writing-renames.test.ts` derives the Cloudflare rules and requires `public/_redirects` to match them exactly. Deleting one rule fails it.

## 3. Site origin
- **One origin.** `site.origin` (`src/lib/site.ts`) is the only origin for canonical, `og:url`, `og:image`, the Twitter image, robots and the sitemap.
- **New default.** It now defaults to the planned `https://callumgrey.dev` (D-021, configuration only), replacing the reserved `example.com` that previews advertised (P04-PR1 L6, P01-PR11 #9).
- **Unchanged guards.** Pages stay `noindex` and the launch guard is unchanged. Indexing still needs `SITE_INDEXABLE=true` with an explicit `SITE_URL`, so the default alone cannot enable it. Unit tests cover both rules.

## 4. JS headroom
- **Before and after.** Gzip application JS per route, measured by the smoke suite at 390 and 1280 px: on `main` 628780d, Home is **155,631 B**. On this branch it is still **155,631 B**; other routes change by at most 5 B. The budget is 163,840 B (160 KiB).
- **Headroom.** Home has 8,209 B (5.0%) on `main`. With PR #14 (Home 156,918 B), it falls to 6,922 B (4.2%), under the 5% watch line.
- **Pinch point.** Home carries the most JS. The next client feature on Home should be measured against the 160 KiB budget before it lands.
