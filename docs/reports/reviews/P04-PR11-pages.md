# P04 review: PR #11, Plotted pages

- **Reviewer:** P04 Lantern (Claude Code). The PR was built by Lathe (Codex), so this review is cross-provider and independent.
- **Commit reviewed:** `fc515b05ae1dc1f5b9f2ac3aec2c77c2ad5bccfc` (`feat/plotted-pages`), compared with `origin/main`.
- **Where I reviewed it:** a throwaway detached worktree at `/private/tmp/claude-501/s/704370562701/scratchpad/pr11.*`, removed afterwards with `git worktree remove`.
- **Ports:** preview on 4442; mutation runs on 4443. I did not use 4202 or 4315.
- **Date:** 2026-12-05
- **Verdict:** **CHANGES REQUIRED**, for one Medium only.
  - **M1:** the mobile LCP target of 2.5 s is now missed on Home and on the project detail page, and the web fonts cause most of the gap.
  - **Everything else passes.** Security, accessibility, correctness, scope and the test checks all pass.
  - **Alternative:** if M00 accepts the LCP miss as a recorded decision for this cycle, this becomes APPROVE with no other changes.

## Commands run (macOS on an Apple M2, Node v22.17.0)

| Command | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run build` | exit 0 |
| `npm run lint` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm test` | exit 0; 53 passed |
| `PORT=4441 npm run test:e2e` | exit 0; 102 passed |
| `npm audit --audit-level=high` | found 0 vulnerabilities |
| `SITE_INDEXABLE=true SITE_URL=https://launch.example npm run build` | **exit 1, as intended.** Output: `Launch guard: placeholder text in out/404.html` |
| `gh pr checks 11` | `quality` passed (2m11s); `secrets` passed (11s). The head is still `fc515b0`. |

## 1. Security

**CSP**
- The export has no inline `<script>`: I found 0 script tags without a `src`.
- `public/_headers` is unchanged.
- The e2e suite still asserts the exact CSP string on every route.
- I injected a `securitypolicyviolation` listener on every route in both themes at 360 and 1280 px. It recorded no violations and no console errors.

**Theme and UI scripts**
- Both scripts are same-origin static files in `public/`:
  - `plotted-theme.js` is 54 lines and loads synchronously in `<head>`. That is intentional, so a saved theme applies before first paint.
  - `plotted-ui.js` is 145 lines and loads with `defer`.
- Neither script uses `innerHTML`, `eval`, `fetch` or network APIs.
- `localStorage` is only read against an allow-list (`dark` or `light`).
- Every storage access is wrapped in `try`.

**No third-party requests**
- My network log covered all 22 routes (21 exported pages plus a 404), in both themes at 360 and 1280.
- Every request went to the same origin, and no response was 4xx or 5xx (the intentional 404 excepted).

**No unsafe HTML**
- `grep -rn dangerouslySetInnerHTML|innerHTML|eval(|new Function|fetch(` over `src` and `public/*.js` found no matches.

**Tools**
- Both tools are still client components, and they make no requests beyond the page and its chunks.
- **Token inspector:**
  - 16,385 characters is rejected with "Enter a token up to 16 KB."
  - A padded or malformed token gets the invalid-token message.
  - An HS256 token is decoded only; the UI states that signatures are not verified.
  - A payload containing `<img src=x onerror=…>` renders as text, with 0 `img` elements in `main`.
- **Text to Base64:** 4,097 characters is rejected with "Enter between 1 and 4096 characters."
- The new sample token is `alg: none` and built locally.
- The copy button uses `navigator.clipboard` only.

**OG image**
- `src/app/opengraph-image.png/route.tsx` is `force-static`. It reads a local subset `.ttf` with `readFile` and makes no network fetch.
- The output `out/opengraph-image.png` is a 1200×630 PNG.
- The `.ttf` holds 11 glyphs (the letters of "Callum Grey" plus `.notdef` and space). Its provenance and SHA-256 are recorded in `docs/SKILLS.md`.

## 2. Accessibility

**axe** (`@axe-core/playwright`, tags wcag2a/aa, 21a/aa, 22aa)
- I ran all 22 routes × {dark, light} × {360, 1280} with reduced motion on: **0 violations.**
- No route overflows horizontally at either width.

**Landmarks and headings**
- Every page has one `header`, one `main` and one `footer`.
- `nav` elements are labelled "Primary", "Footer" and the breadcrumb. Articles add sidenote `aside`s.
- Every page has exactly one `h1` and no skipped heading levels. For example, Home is `1 2 3 3 3 2 3 3 3 2 3 3 3 2`.

**Keyboard, desktop at 1280 (dark)**
- The tab order is:
  1. skip link
  2. home mark
  3. 6 nav links
  4. project rows
  5. "Open the token inspector"
  6. the two scrollable `pre` blocks, which are focusable
  7. writing rows
  8. "Contact details"
  9. footer nav, Security and Colophon
  10. the theme radio group
- Every stop shows a visible 2 px accent outline (`#E2A23B` dark, `#8A5300` light).
- Row links draw the outline on a stretched `::after` covering the whole row. I checked the screenshot.
- In the theme radio group, the arrow keys change the theme immediately, and the saved choice survives a reload (`data-theme=light`, radio checked).

**Keyboard, mobile at 360 (light)**
- The tab order is: skip link, then home mark, then Menu.
- Menu opens a modal `<dialog>` with focus on "About".
- Tab cycles About → … → Contact → Close → About.
- Esc closes the menu and returns focus to Menu.

**Target size (D-029)**
- I measured every visible interactive element on all routes at 360 and 1280: none is smaller than 44×44.
- Theme radios use 44 px labels, and row links use the stretched row.
- The skip link is 154×45 when focused.

**Reduced motion**
- With `reduce`:
  - `plotPending` is not set
  - `data-drawing` is absent
  - `document.getAnimations()` is empty
  - `stroke-dashoffset` is 0
- With `no-preference`, the plot runs `plot-stroke`, `plot-settle` and `plot-pen-up` once.

**200% text at 360** (root font-size set to 200% on Home, a project, the Token inspector, an article, Experience and About)
- `scrollWidth` stays at 360 everywhere.
- Only the `pre.code-block` elements scroll, and only inside their own box. That is allowed for code under 1.4.10, and they are keyboard-focusable.

## 3. Performance

**JS gzip per route** (from the e2e log)

| Route | Gzip bytes |
|---|---|
| Home | **153,598** (Lathe claimed 153,599) |
| Token inspector | 152,558 |
| Projects | 151,300 |
| Project detail | 151,148 |
| Tools | 150,901 |
| About | 150,266 |
| Experience | 148,891 |
| Writing | 148,758 |
| Contact | 148,277 |

- The cap is 160 KiB = 163,840 B.
- **Headroom on Home is 10,242 B (6.3%).**

**Lighthouse conditions**
- Lighthouse 12.8.2 (isolated install).
- `CHROME_PATH` = Playwright Chromium 1255.
- Flags: `--form-factor=mobile --throttling-method=simulate --chrome-flags=--headless=new`, performance only.
- Three sequential runs per page against `PORT=4442 node scripts/preview.mjs` (gzip).
- Load average was 13 → 10. That is high, but simulated throttling is largely insensitive to it. The benchmark index was 2,929–3,092.
- Raw JSON is in `/private/tmp/claude-501/s/704370562701/scratchpad/lh-pr11.*/`.

| Page | LCP (runs) | **LCP median** | TBT median | CLS median (runs) | FCP | Transfer | Score |
|---|---|---|---|---|---|---|---|
| Home | 2,889 / 2,865 / 2,853 | **2,865 ms** | 12 ms | 0 (0 / 0 / 0.054) | 1,209 ms | 265,309 B | 0.95 |
| Project detail (`/projects/ledger-of-changes/`) | 2,720 / 2,765 / 2,774 | **2,765 ms** | 0 ms | 0.054 (0.054 / 0 / 0.054) | 1,060 ms | 257,844 B | 0.96 |
| *PR #7 shell Home, for reference* | | *2,261 ms* | *56 ms* | *0* | *754 ms* | *186,315 B* | *0.99* |

- **LCP element:** the intro `<p>` on Home and `p.lede` on the detail page.
- **LCP breakdown:** TTFB is about 455 ms and **render delay about 2.4 s**. Resource load time is 0, because the element is text.

**Attribution experiment** (Home, 2 runs each, using `--blocked-url-patterns`)

| What I blocked | LCP | FCP |
|---|---|---|
| nothing (median above) | 2,865 | 1,209 |
| `plotted-theme.js` only | 2,845 / 2,720 | 1,059 |
| `*.woff2` only | 2,503 / **2,122** | 1,058 |
| both | 2,502 / 2,462 | 1,059 |

The web fonts account for about 350–750 ms of LCP. The synchronous theme script costs about 150 ms of FCP but little LCP. Both fonts load at High/VeryHigh priority (Hanken is preloaded), and LCP settles only after the text repaints in the web font.

## 4. Correctness

**D-024 canonical figure**
- `.opening .plot-route` `d` is byte-identical at 360 and 1280 (`M15 8 L15 5 L12 5 …`).
- It is the same on `/about/`'s hero.
- The e2e test checks the same at 360 / 390 / 768 / 1280 / 1440.

**Launch guard:** it still fails closed, at `out/404.html`, with `SITE_INDEXABLE=true`.

**`/insights`:** `/insights/`, `/insights/writing-entry-one/`, `/insights/insight-entry-one/` and `/writing/insight-entry-two/` all serve the noindex fallback with the correct meta-refresh target. `public/_redirects` is unchanged.

**Metadata**
- Every route has:
  - a unique `<title>`
  - a description
  - a canonical
  - `robots noindex, nofollow` (pre-launch)
  - full OG and Twitter tags, with `og:image` 1200×630
  - icon links for `icon-32.png`, `icon.svg` and `apple-touch-icon.png` 180×180, which closes my PR #8 L1
- Pre-launch `sitemap.xml` is an empty `<urlset>`, and `robots.txt` has no sitemap line. Both are as designed.
- **Gap:** see L1.

**Fonts:** `docs/SKILLS.md` now records the upstream URLs, versions and SHA-256 for both WOFF2 files and the OG subset, which closes my PR #8 L2.

## 5. Tests and scope

**Mutation spot-checks.** I mutated each feature in the worktree, ran the suite, then restored the files and rebuilt. Afterwards `plotted.spec.ts` passed 14/14.

| Mutation | Result |
|---|---|
| Remove the menu focus trap (`plotted-ui.js` keydown handler returns immediately) | **Caught:** "traps the mobile menu…" fails at 390 and 1280 (`toBeFocused`, received inactive) |
| Ignore the saved theme (`plotted-theme.js` never applies the stored value) | **Caught:** the same test fails (`toBeChecked`) |
| Animate under reduced motion (CSS `@media all` plus the JS `reduce` guards removed) | **Caught:** "plots once per page and renders a settled path immediately for reduced motion" fails at both widths |
| Shrink nav, menu and theme targets to 24 px (`shell.css`) | **Caught:** "keeps readouts, placeholders and interactive targets usable on small screens" fails at both widths (`toBeGreaterThanOrEqual(44)`) |

In the combined CSS run, only those 4 tests failed and the other 86 passed, so each failure is attributable.

**Scope:** `git diff --stat origin/main...HEAD` over `scripts/`, `public/_headers`, `public/_redirects`, `.github/`, `package.json` and `package-lock.json` is **empty**. No new dependencies.

## Findings

**Critical / High:** none.

**Medium**
- **M1. Mobile LCP misses the 2.5 s target on the Plotted pages.**
  - **Evidence:**
    - Home median is 2,865 ms and project detail is 2,765 ms. The PR #7 shell was 2,261 ms.
    - `docs/ARCHITECTURE.md:73` records the 2.5 s mobile LCP target as met, and that line is not updated here.
    - Blocking only the WOFF2 files brings Home to 2,122–2,503 ms.
    - The PR body reports JS bytes but no Lighthouse numbers.
  - **Fix (pick one, then re-measure with 3 runs and update ARCHITECTURE):**
    - (a) Use `font-display: optional` for Hanken Grotesk, which carries the LCP text. The metric-matched Arial fallback already exists, so the visual cost is small.
    - (b) Stop Martian Mono competing at VeryHigh priority on first view. It is only used for readouts and code: lazy-apply it, or keep its `font-display: swap` without any preload-equivalent priority.
    - (c) Subset Hanken further for the opening text.
  - **Or:** M00 records an explicit acceptance of about 2.8 s for this cycle.

**Low**
- **L1. `/security/` and `/colophon/` would be missing from the launch sitemap.**
  - **Evidence:** `src/app/sitemap.ts` lists only `Object.values(pages)` plus collection entries. `pages` in `src/lib/site.ts` has no entry for either new route.
  - **Fix:** add them to `pages`, with a `placeholder` flag if needed, or list them in the sitemap explicitly. Extend `seo.test.ts` to assert them in the launch sitemap.
- **L2. A new, small layout shift on the project detail page.**
  - **Evidence:** CLS is 0.054 in 2 of 3 runs, and the shifted node is `main.site-main`. Home showed 0.054 once. It stays under 0.1 ("good").
  - **Likely cause:** a font swap. The fallback `size-adjust` / `ascent-override` values may not match closely enough.
  - **Fix:** confirm with a trace. It should resolve along with M1 (a).

**Nit**
- `plotted-theme.js` is parser-blocking: Lighthouse estimates 305 ms, and I measured about 150 ms of FCP. That is the deliberate price of no theme flash under a no-inline CSP. Keep it, but don't let it grow: the plot-pending block could move behind the same guard in the deferred script if it becomes heavier.
- On Home the JS budget headroom is 10,242 B (6.3%). Any new client component on Home should come with a size check.
- `twitter:card` is `summary` while a 1200×630 image is supplied. Consider `summary_large_image`.
- `og:image:alt` is just "Callum Grey". Something like "Callum Grey, with a plotted line drawing" describes the image better.

---

# Re-check: PR #11 at `64fc15d` (2026-12-05)

- **Scope:** the delta from `fc515b0` to `64fc15d`, in two commits: `c5263d0` "Register supporting pages and refine share metadata" and `64fc15d` "Refine Plotted figures, navigation and font delivery". 21 files changed, +497/−114.
- **Where I checked it:** a fresh throwaway worktree, removed afterwards. Preview on 4442 (stopped), e2e on 4451.
- **M00 decision:** M1 (LCP) is **accepted for the Cycle 02 merge only**, recorded as D-031. The 2.5 s target stays a Gate B launch requirement and goes to P03 in Cycle 03.
- **Re-check verdict:** **APPROVE.** L1 and L2 are fixed and M1 has improved. The delta scan found no regressions.

## Checks

| Command | Result |
|---|---|
| `npm ci`, `build`, `lint`, `typecheck` | exit 0 |
| `npm test` | 54 passed |
| `PORT=4451 npm run test:e2e` | 110 passed |
| `npm audit --audit-level=high` | 0 vulnerabilities |
| `SITE_INDEXABLE=true … npm run build` | exit 1, as intended (`Launch guard: placeholder text in out/404.html`) |
| `gh pr checks 11` at head `64fc15d` | `quality` passed (2m19s); `secrets` passed (12s) |

## 1. CLS: **0**
Lighthouse gave CLS 0 in all 6 runs (Home 0/0/0; project detail 0/0/0). That closes L2, which was 0.054 before.

## 2. Sitemap (L1): **fixed, and the test bites**
- `src/lib/site.ts` now has `pages.security` (`placeholder: false`) and `pages.colophon` (`placeholder: true`).
- `seo.test.ts` now asserts `/security/` in the launch sitemap.
- A new test globs `src/app/*/page.tsx` and requires every top-level route to be in the sitemap once its page is approved.
- **Mutation:** I removed `pages.colophon`. "includes every top-level routed page…" then failed (`-"/colophon/"`), and so did the metadata test. After restoring the entry, all 13 tests passed.

## 3. Fonts: **verified**
- **Hashes:** SHA-256 of `public/fonts/*.woff2` matches the new `docs/SKILLS.md` table exactly:
  - Hanken `8d8daa37…25b5e9`
  - Martian `55258b3a…228c14`
- **Licences:** both OFL files are present.
- **Dependencies:** there is no `package.json` or lockfile change. fontTools ran outside the repo.
- **File sizes:**
  - Hanken went from 34,704 to 22,424 B: a `wght` 400–600 variable instance. CSS uses only 400, 500 and 600, so no weight synthesis occurs.
  - Martian went from 38,492 to 10,460 B: a static instance at wght 400 and wdth 87.5, which matches `--data-width: 87.5%`. Advance widths went from 750 to 650 units, as expected for that width.
- **Coverage:** identical to the previous Latin set. The cmap went 222 → 222 for Hanken and 224 → 224 for Martian, with 0 code points lost and the glyph counts unchanged (268 and 276).
  - Spot-check: “ ” ‘ ’ – — … × ° · © € £ § ¶ • ½ ™ é ü ñ ç ß ø å æ œ are all present in both fonts.
  - → and ← are absent in both, and were absent before.
- **Delivery:**
  - Hanken uses `font-display: optional` and is preloaded through `react-dom` `preload()`.
  - Martian no longer has an `@font-face`. `plotted-ui.js` loads it after `window.load`, when a `.data` element intersects the viewport: a same-origin `fetch` at `priority: "low"`, wrapped in `FontFace` with a `.catch` that keeps the metric fallback.
  - Confirmed in a browser: `Martian Mono 400 87.5%` loads after the page load.
  - The fallback metrics were re-tuned for the narrower width.

## 4. Delta regression scan: **no regressions**

**`plotted-ui.js`**
- It adds the font loader described above, plus sequence-line geometry read from `getBoundingClientRect` and the `--sequence-step` custom property. That geometry is set with `setAttribute("d", …)` from numbers only.
- There is no `innerHTML`, `eval` or `new Function`.
- There is one new `fetch`, to the constant same-origin URL `/fonts/martian-mono-latin.woff2`. The existing CSP already allows it (`connect-src 'self'`, `font-src 'self'`), and the probe logged no CSP violations.
- A grep of every `+` line under `src/` for `dangerouslySetInnerHTML`, `innerHTML`, `eval(` and `new Function` found no matches.

**CSP and network**
- `_headers` is unchanged.
- Across 22 routes × 2 themes × 360/1280 there were 0 third-party requests, 0 CSP violations, 0 console errors and 0 bad responses.

**Accessibility**
- axe found **0 violations** across all 88 combinations, with no horizontal overflow.
- Every page has one `h1` and no skipped heading levels.
- No interactive target is smaller than 44 px.
- Keyboard: the skip link, home mark and Menu all show a visible ring. The menu traps focus and Esc returns focus to Menu. The theme radios persist across reload.
- 200% text at 360 stays at `scrollWidth` 360; only code blocks scroll, inside their own box.

**Reduced motion:** with `reduce` there are no animations, `data-drawing` is absent and the dash offset is 0. With `no-preference` the plot draws once.

**Correctness**
- The D-024 figure `d` is identical at 360 and 1280 and on About.
- The tools still enforce their limits (16 KB token, 4,096 characters), decode only, and render the XSS payload as text.
- The `/insights` fallbacks are correct.

**JS budget**

| Route | Gzip bytes |
|---|---|
| Home | **155,627** (was 153,598, +2,029 B) |
| Token inspector | 153,225 |
| Projects | 152,947 |

**Headroom on Home is now 8,213 B (5.0%).**

**Share metadata:** `twitter:card` is now `summary_large_image`, and the OG alt reads "Callum Grey, with a plotted line drawing". That closes both Nits.

## Lighthouse

**Conditions:** same as before (12.8.2, Chromium 1255, mobile, simulated throttling, gzip preview, 3 sequential runs). Load average was 4.1 → 12.2 and the benchmark index 2,948–3,089.

| Page | LCP runs | **LCP median** | TBT median | CLS | FCP median | Transfer |
|---|---|---|---|---|---|---|
| Home | 2,738 / 1,708 / 1,509 | **1,708 ms** | 38 ms | 0 | 947 ms | 228,630 B |
| Project detail | 2,658 / 2,662 / 2,573 | **2,658 ms** | 21 ms | 0 | 907 ms | 221,143 B |
| *Before (`fc515b0`)* | | *2,865 / 2,765* | *12 / 0* | *0 / 0.054* | *1,209 / 1,060* | *265 / 258 KB* |

**How to read these numbers**
- Home is **bimodal**:
  - The LCP element is always the intro `<p>`. Its render delay was 2,284 ms in one run and 1,054–1,255 ms in the other two.
  - Under `font-display: optional`, LCP depends on whether Hanken arrives inside the block period.
  - Treat the 1,708 ms median as optimistic; the slow mode, around 2.7 s, still occurs.
- The project detail page is consistent at about 2.66 s, which is still over 2.5 s. That matches M00's same-session candidate figures (2,709 / 2,660 ms) and their account of the remaining render delay: the sync `plotted-theme.js` (Lighthouse estimates 304 ms) plus the larger CSS.
- This is covered by D-031 for Cycle 02 only.

## Remaining items (none block the Cycle 02 merge under D-031)
- **M1 (accepted, D-031):** the project detail LCP is still about 2.66 s, and Home is bimodal at 1.5–2.7 s. **For P03 in Cycle 03:** the sync theme script and the CSS size are the remaining causes. Re-measure on Gate B hardware with more than 3 runs because of the bimodality.
- **Nit:** with Martian loaded after `load`, data and readout text renders in Courier New first and then swaps. CLS measured 0, so the re-tuned fallback metrics hold. Without JavaScript, the readouts stay in the fallback, which is acceptable.
- **Nit:** JS headroom on Home is down to 5.0%.
