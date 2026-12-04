# P04 review: PR #7, Cycle 02 platform

- **Reviewer:** P04 Lantern (Claude Code). The author is Keel (Codex), so this review is independent.
- **Commit reviewed:** `09ec3f528d5239f348e13b3a6bc487196089b413`, branch `chore/cycle-02-platform`, compared with `origin/main`.
- **Date:** 2026-12-04
- **Verdict:** **APPROVE.** No blockers. There are two Low follow-ups and two Nits.

## Commands run (local: macOS on an Apple M2, Node v22.17.0)

| Command | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run build` | exit 0. Postbuild: "CSP: wrote 58 non-blocking same-origin scripts for 17 HTML files." |
| `npm run lint` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm test` | exit 0; 5 files, 34 tests passed |
| `npm run test:e2e` | exit 0; 44 passed. JS per route is 142,434–146,284 gzip bytes, under the 160 KiB cap. |
| `npm audit --audit-level=high` | found 0 vulnerabilities |
| `gh pr checks 7` | `quality` passed (1m53s); `secrets` passed (5s); head is `09ec3f5` |

I found no `.skip`, `.only` or disabled axe rules among the changed tests.

## 1. Performance claims

**Conditions:**
- Lighthouse 12.8.2 at `/private/tmp/pbw-follow.r4gjqT9X/lighthouse-cli/node_modules/.bin/lighthouse`.
- `CHROME_PATH` set to Playwright Chromium 1255 (HeadlessChrome/159).
- Flags: `--form-factor=mobile --throttling-method=simulate --chrome-flags=--headless=new`.
- Three sequential runs per page, median reported, against `PORT=4411 node scripts/preview.mjs` on this branch's build.
- Load average was 2.8–4.8 and the benchmark index 2,348–3,139.
- Raw JSON is in `/private/tmp/claude-501/s/704370562701/scratchpad/lh-pr7.dJDJ/`.

| Page | LCP | FCP | CLS | TBT | Transfer | Score | Render-blocking |
|---|---|---|---|---|---|---|---|
| Home, PR #7 (median) | **2,261 ms** (2,325 / 2,261 / 2,211) | 754 ms | 0 | **56 ms** (92 / 50 / 56) | **186,315 B** | 0.99 | 1: the 4 KB CSS file only |
| Project detail, PR #7 (median) | 2,105 ms | 754 ms | 0 | 23 ms | 187,752 B | 0.99 | 1: the CSS file |
| Home, platform shell before this PR (my control run for Gate A, same tool, uncompressed preview) | 4,050 ms (2,411–4,790) | ~1,210 ms | 0 | 32–513 ms | 550,686 B | 0.70–0.98 | about 20 scripts plus the CSS file |

How the claims hold up:
- **Before: 3.99 s / 551 KB.** My earlier independent control matches it: 4.05 s and 550,686 B.
- **After: 2.10 s / 186 KB.** I measured 2.26 s and 186,315 B. The LCP is within run-to-run noise, since my runs were under higher machine load. The transfer size matches exactly.
- **0 parser-blocking scripts.** Confirmed: the only render-blocking resource left is the stylesheet.
- **The LCP element** is the home intro `main > p`.

**TBT 24 → 51 ms (I measured a median of 56 ms): acceptable.**
- It stays well inside the Gate A rubric's top band (≤ 100 ms) and Lighthouse's "good" range.
- The cause is expected. The deferred scripts now execute as one batch after parsing, so their work merges into a few longer tasks (100–142 ms in run 1, a single 106 ms task in run 3) instead of many short ones during parsing.
- **Follow-up:** watch TBT once a real concept with fonts and the plot motion sits on top. If it exceeds 100 ms, look at splitting the Flight payload, not at re-blocking the parser.

## 2. Deferred bootstrap

### Script order
In `out/index.html` and `out/tools/text-encode/index.html` the order is:
1. Next's `noModule` polyfill. It is the only script in `<head>` and is ignored by module browsers.
2. Every extracted Flight/bootstrap script (`/_site/scripts/<sha256>.js`) with `defer`, in their original document order.
3. Every `/_next/static/chunks/*.js` framework chunk, rewritten from `async` to `defer` and moved after the last extracted script.

Classic deferred scripts run in document order before `DOMContentLoaded`, so the Flight data always runs before the framework. The script fails closed in two places: it throws on an inline `async` script, and on unknown inline script types. Module scripts keep module (deferred) semantics. The edit sort (`b.start - a.start || b.end - a.end`) applies the zero-width insertion after the replacement it follows, with no overlapping ranges.

### Hydration
- **Slow scripts:** I delayed `/_site/scripts/**` by 0, 250 and 1,000 ms, 5 runs each. The encoder hydrated and produced `cmVhZHk=` every time (15/15), with no page errors.
- **Client navigation:** with 800 ms delays, Home, both tools and then client navigation to About all ran with 0 console errors or warnings.
- **Fast path under heavy CPU load:** at 6× CPU throttle, the Token inspector decoded `{"a":1}`.
- The e2e suite also asserts that client navigation keeps the same document (`performance.timeOrigin`). Both tools are exercised there.

### Does the new regression test bite? Not as written (Low, see L1)
I copied `out/` and changed the framework chunks back to `async`, leaving the extracted data deferred. That is the ordering the code comment calls the race. Against that build, the same steps as `hydrates the encoder when extracted bootstrap chunks are slow` **still passed** at every delay (15/15).
- Either Next defers closing the Flight stream until `DOMContentLoaded`, which would make the race unreachable, or the test doesn't create the race.
- Either way, the test guards against hydration breaking under slow scripts, which is useful. It does not prove the ordering fix.
- The structural e2e assertion (every `/_site/scripts/` tag is `defer` or `module`, never `async`) does guard the change.

### CSP
- `git diff origin/main...HEAD -- public/_headers` is empty.
- There are no hashes, nonces or `unsafe-*` directives.
- The e2e suite asserts the exact CSP string on every route.
- 0 inline executable scripts remain in the export.

## 3. Compressed preview (`scripts/preview.mjs`)

Checked with `curl` against PORT 4411:
- `/`, a JS chunk, `/sitemap.xml`, `/robots.txt`, `/insights/` and the 404 page all return `Content-Encoding: gzip` plus `Vary: Accept-Encoding` for `Accept-Encoding: gzip, br`.
- `gzip;q=0`, or no header at all, returns identity with `Vary` still present.
- The immutable `Cache-Control` header is kept on chunks.
- Only `text/*`, `application/json|xml` and `image/svg+xml` are compressed. woff2, png and ico are excluded by type, so already-compressed assets are not re-compressed.
- HEAD returns the headers with an empty body. The e2e test also checks that the gunzipped body is byte-equal to the identity body.

**Path traversal: none.** Each of these returns 404 (sent with `curl --path-as-is`):
- `/..%2f..%2fpackage.json`
- `/%2e%2e/%2e%2e/package.json`
- `/..%252f..%252fpackage.json`
- `/..\..\package.json`
- `/%00`
- `/insights/%2e%2e/%2e%2e/package.json`
- `/_redirects`, `/%5f%72edirects` and `/_headers`

`resolve` plus the root-prefix check, together with the new `hostConfig` set, holds.

## 4. Writing migration

- **Cloudflare rules (`public/_redirects`).** They send 301s for `/insights`, `/insights/`, `/insights/:slug`, `/insights/:slug/` and the `/insights/*` splat to the matching `/writing/` path.
  - Cloudflare's docs state "Redirects are always followed, regardless of whether or not an asset matches the incoming request", so the fallback files will not shadow the 301s.
  - The first matching rule wins, and the explicit trailing-slash rules cover `/insights/foo/`.
  - That is 5 rules, well under the 100 dynamic-rule limit.
  - Source: https://developers.cloudflare.com/pages/configuration/redirects/
- **Fallback pages.** `out/insights/index.html` and `out/insights/<slug>/index.html` are generated for every exported Writing page. Each has:
  - `<meta name="robots" content="noindex, nofollow">`
  - `<meta http-equiv="refresh" content="0; url=/writing/<slug>/">`
  - a plain link

  They contain no script, so they comply with the CSP. Slugs are preserved and URL-encoded. The e2e test confirms the redirect with JavaScript disabled, and that `/insights/missing-entry/` returns 404.
- **Sitemap.** It reads `writing`. `seo.test.ts` asserts the launch sitemap lists `/writing/` and `/writing/approved-article/`, and no `/insights` URL.
- **Leftover "insight" references** (`grep -rni insight` outside reports and brand docs):
  - `docs/PROJECT.md:10` still lists "Insights" as a page (L2).
  - The placeholder slugs are still `insight-entry-one` and `insight-entry-two` (Nit; they are preserved on purpose by the redirect).
  - Everything else is the redirect rules, tests, decision records or historical notes.

## Findings

**Critical / High / Medium:** none.

**Low**
- **L1. The slow-bootstrap regression test does not fail against the ordering it was written to prevent.**
  - **Location:** `tests/e2e/smoke.spec.ts:303-320`; the comment is at `scripts/harden-export.mjs:59-60`.
  - **Evidence:** With framework chunks reverted to `async` and the data deferred, the test steps passed 15/15 at 0, 250 and 1,000 ms delays.
  - **Fix:** Either reword the comment and test name to say what they actually guard (hydration under slow bootstrap), or add a test that does bite. For example, delay only the *last* extracted Flight script and assert that a client component rendered from that payload appears. The existing structural assertion that bootstrap tags are `defer`/`module` should stay, since it does guard the change.
- **L2. `docs/PROJECT.md:10` still lists "Insights" in the page list.**
  - **Fix:** change it to "Writing", per D-019.

**Nit**
- The placeholder slugs `insight-entry-one` and `insight-entry-two` keep the old name. Rename them when real articles replace the placeholders. The `/insights/*` splat will still redirect old URLs.
- The local preview does not emulate `_redirects`: it serves the 200 fallback rather than a 301. That is fine and documented in ARCHITECTURE. Confirm the 301s on the first Cloudflare preview deploy with `curl -I https://<preview>/insights/insight-entry-one/`.
