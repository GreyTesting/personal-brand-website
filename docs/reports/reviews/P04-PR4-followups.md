# P04 review: PR #4 platform follow-ups

- **Reviewer:** P04 Lantern (Claude Code). Keel (P03, Codex) wrote these changes, so this review is independent of the author.
- **Commit reviewed:** `466e69b` on `chore/platform-followups`, against `origin/main`
- **Date:** 2026-12-04
- **Verdict:** **APPROVE.** No blockers. Two PR #1 findings stay open by choice: L6 is accepted and documented, and L8 was out of scope. The new items below are Low or Nit.

## Commands run (local: macOS, Node v22.17.0, npm 10.9.2)

| Command | Result |
|---|---|
| `npm ci` | exit 0, 0 vulnerabilities |
| `SITE_INDEXABLE=true SITE_URL=https://launch.example npm run build` | **exit 1** (expected). The postbuild prints `Error: Launch guard: placeholder text in out/index.html`. |
| `npm run build` (default) | exit 0. Postbuild wrote 58 same-origin scripts for 17 HTML files. |
| `npm run lint` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm test` | exit 0; 5 files, 34 tests passed |
| `npm run test:e2e` | exit 0; 38 passed. JS per route: 142,430 B gzip (`/`) up to 146,279 B (`/tools/token-inspector/`), all under the 160 KiB cap. |
| `npm audit --audit-level=high` | exit 0, found 0 vulnerabilities |
| `gh pr checks 4` | `quality` passed (1m37s); `secrets` passed (11s) |
| `diff <(git show origin/main:package-lock.json) package-lock.json` | identical |
| `git diff origin/main...HEAD -- package.json` | Only change is the `"lighthouse": "node scripts/lighthouse.mjs"` script. Dependencies and devDependencies are unchanged. |

Independent checks beyond the suite:

- **Mutation check for M3.** I deleted one extracted `/_site/scripts/*.js` file from `out/` and ran the `project-entry-one` smoke test. It **failed**, then I restored the file. A missing asset on a content page is no longer silent.
- **Token inspector browser probe** (Playwright Chromium, preview server, 360 px):
  - 0 requests after load across 8 inputs
  - 0 console messages and 0 CSP violations
  - `localStorage`, `sessionStorage` and cookies all empty
  - An `<img onerror>` payload in the claims rendered as text, with 0 `<img>` elements injected
  - Edge cases: an HS256 token with a signature decodes; leading and trailing whitespace is trimmed; `alg: "NONE"` with an empty signature, standard-Base64 `+`, padded segments and 16,384 `a`s are all rejected; input over 16 KB gets the size message.
- **Primary nav state.** On a tool page, the nav shows `Tools=location`.
- **404 page.** `out/404.html` now has a single robots meta, which resolves Nit N1.

## Status of my PR #1 findings

| # | Status | Evidence |
|---|---|---|
| M1 launch guard | **Fixed** | `scripts/launch-guard.mjs` fails on any `[PLACEHOLDER` text. It also fails on any `data-placeholder="true"` element that has no `noindex` robots meta. It runs from `harden-export.mjs` when `SITE_INDEXABLE=true` or `<html data-site-indexable="true">`. Home, About and Contact are flagged `placeholder: true` (`src/lib/site.ts`). Collection pages derive the flag from their entries, and the sitemap filters flagged pages out. I watched the real launch build exit 1. `tests/unit/export.test.mjs` covers four cases, both through the env var and the HTML attribute. |
| M2 launch SEO untested | **Fixed** | `tests/unit/seo.test.ts` (launch env and mocked catalog) asserts: exact sitemap URLs with placeholders excluded; `robots().sitemap`; absolute canonical and OG URLs; `noindex` for flagged pages and the 404; and 10 invalid `SITE_URL` forms, including unset and `https://example.com`. |
| M3 console filter / JS budget | **Fixed** | `smoke.spec.ts` now allows "Failed to load resource" only for the document URL on the 404 route. It records every same-origin response ≥400 (again except that one document) and every failed script or stylesheet. It sums the gzip size of script bodies and caps each route at 160 KiB (D-107). The mutation check above confirms it bites. The Lighthouse runner is isolated (D-105). |
| L1 hardening asserted indirectly | **Fixed** | Exact `toMatchObject` on CSP, COOP, CORP, Permissions-Policy, Referrer-Policy, HSTS, nosniff and XFO, plus no `cache-control` on HTML. Each route asserts in-browser that there are 0 inline non-JSON scripts. |
| L2 no `aria-current` | **Fixed** | `src/components/nav-link.tsx` sets `page` on an exact match and `location` on a section match. Asserted on every 200 route. |
| L3 no-JS tool state | **Fixed** | `ToolFallback` reads "This tool runs in your browser and needs JavaScript.". Asserted with JS disabled for both tools. |
| L4 tests pinned to fixtures | **Fixed** | Count and `placeholder === true` pins removed. `placeholder` must now equal "copy contains `[PLACEHOLDER:`", in both directions, for catalog entries and tools. |
| L5 shared-file restyling friction | **Fixed** | Semantic hooks (`.site-header`, `.site-nav`, `.site-nav-list`, `.site-main`, `.site-footer`, `.entry-list`, `.entry-detail`, `.placeholder-flag`) and type-scale tokens in `tokens.css`. ARCHITECTURE has a new "Prototype styling" section. |
| L6 example.com canonical | **Not fixed, accepted** | `src/lib/metadata.ts` is unchanged. The README now documents the reserved `https://example.com` as the pre-launch default. The launch guard plus `SITE_URL` validation stop it reaching production. This is acceptable. |
| L7 headers and caching | **Fixed** | `public/_headers` adds COOP and CORP `same-origin` and immutable one-year `Cache-Control` on `/_next/static/*` and `/_site/scripts/*`. `preview.mjs` now parses each rule separately, and the smoke suite checks the immutable header on every hashed asset. |
| L8 favicon | Not fixed (not in scope) | Still no `icon` link or favicon in `out/`. Can wait for brand assets. |
| N1, N3 | Fixed | One robots meta on the 404 page. The no-op reduced-motion emulation is removed. |

## D-014 Token inspector

| Requirement | Result | Evidence |
|---|---|---|
| Decode-only | Pass | `decode-token.ts` returns `{ header, claims }` only. The signature is checked for shape and never interpreted. No crypto APIs are used. |
| Never claims verification | Pass | The UI says "Decodes only. It does not verify signatures, so never trust a token just because it decodes." The e2e test asserts this text. ARCHITECTURE says "does not verify signatures". |
| 16 KB limit enforced | Pass | `input.length > 16384` is rejected before any parsing. Covered by unit and e2e tests and my probe. The limit counts UTF-16 code units, which equals bytes for any input that could pass the base64url check. |
| base64url validation | Pass | Each segment must match `/^[A-Za-z0-9_-]+$/` with `length % 4 !== 1`. The UTF-8 decoder is fatal. Header and claims must be JSON objects. An empty signature is allowed only with `alg === "none"` (case-sensitive). Standard-Base64 `+`/`/`, padding, a bad length, invalid JSON, arrays and a 4th part are all rejected, by unit tests and by my probe. |
| No network | Pass | No `fetch` or XHR in the source. The e2e test asserts 0 requests during decoding. My probe saw 0 requests, empty storage, and `spellCheck={false}`, which avoids cloud spellcheck in some browsers. |
| Content | Pass | The tool is `placeholder: false` with factual tool copy only. The fixtures are synthetic (`demo-user`). |

## Were tests weakened?

No. I found no `.skip`, `.only`, `fixme`, `disableRules` or `exclude` in `tests/`. The axe tags are unchanged. The console exemption is narrower than before: only the 404 route's document URL. The CSP assertion went from `toContain("script-src 'self'")` to an exact match on the full policy. The catalog and tool unit tests replaced fixture pins with stronger two-way invariants. The only removed assertion is the no-op `emulateMedia({ reducedMotion })` (N3).

## New findings (non-blocking)

**Low**

1. **The launch guard only runs through `npm run build`.**
   - **Location:** `scripts/harden-export.mjs:7-16`
   - **Evidence:** The guard lives in the npm `postbuild` hook. Cloudflare's Next.js preset suggests `npx next build`, which skips both the guard and the CSP script extraction. ARCHITECTURE already says to use the npm script.
   - **Fix:** At launch, add a pre-deploy check (or a CI job with `SITE_INDEXABLE=true`) that fails if `out/_site/scripts/` is missing. Alternatively, throw from `src/lib/site.ts` when `indexable` is set and any catalog or page entry is a placeholder. That catches the bypass for data-driven pages.

2. **The Token inspector shows the same error message for every failure.**
   - **Location:** `src/tools/decode-token.ts:3-4`
   - **Evidence:** "A token has three parts separated by dots" also appears for a three-part token with padding, `alg: "NONE"` or invalid JSON. That misleads the user.
   - **Fix:** Use distinct messages for structure, encoding, JSON and missing signature.

**Nit**

- The size check runs before `trim()`. A valid token followed by more than ~16K of whitespace is rejected (`decode-token.ts:23-27`). Trim first, then check the length.
- "Category: inspect" is lowercase, but the other tool uses "Text" (`src/tools/manifest.ts:12`).
- The fallback text "…needs JavaScript." also briefly shows for JS users while the chunk loads. Wording such as "Loading… This tool needs JavaScript." would be accurate in both states.
- `aria-current="location"` for section links works, but `"true"` is the more common value for "current section".
