# P04 review: PR #1 platform foundation

- **Reviewer:** P04, Independent Quality, Security and Accessibility (Claude Code). I did not implement this work; P03 (Keel, Codex) built it.
- **Commit reviewed:** `5ec86e7` on `chore/platform-foundation` (PR head `5ec86e70ed48bd6fec434b979fca432e18f628ee`)
- **Date:** 2026-12-04
- **Verdict:** **APPROVE WITH FOLLOW-UPS.** There are no Critical or High findings. Fix M1 before any build sets `SITE_INDEXABLE=true`. Fix M2 and M3 before the prototypes depend on the shell.

## Commands run (local: macOS, Node v22.17.0, npm 10.9.2)

| Command | Result |
|---|---|
| `npm ci` | exit 0; 232 packages added, 0 vulnerabilities |
| `npm run build` | exit 0; 16 HTML files; postbuild wrote 54 same-origin scripts |
| `npm run lint` | exit 0, no output |
| `npm run typecheck` | exit 0 |
| `npm test` | exit 0; 2 files, 6 tests passed |
| `npm run test:e2e` | exit 0; 32 passed (Chromium at 390 and 1280) |
| `npm audit --audit-level=high` | exit 0; found 0 vulnerabilities |
| `gh pr checks 1` | `quality` passed (1m26s); `secrets` passed (12s) |

Extra independent checks:

- **Export inspection.** `out/**/*.html` has 0 executable inline `<script>` elements and 0 `style=""` attributes. No external origins are loaded at runtime. The only non-local URLs in the output are `https://example.com` in canonical and OG tags, plus namespace and documentation strings inside the framework JS.
- **Browser probe** (Playwright Chromium against `node scripts/preview.mjs`, script kept outside the repo):
  - I client-navigated every primary nav link and opened a detail page. There were no `securitypolicyviolation` events, no console messages and no 4xx/5xx responses.
  - Tab order: skip link, then 7 nav links. Each showed a 2px `#173f87` solid outline. Skip link plus Enter moves focus to `<main>`.
  - axe (wcag2a/aa, 21a/aa, 22aa) found 0 violations in the tool's error state and result state. axe with all rules, including best-practice, also found 0.
  - Reflow at 320, 360, 768, 1280 and 640@2x on `/`, the tool page and a project detail page: no horizontal overflow.
  - No CSS transitions or animations are present, so there is nothing for reduced motion to gate.
  - Pasting 2,000,000 characters was rejected with the limit message. No hang.
- **Headers** (`curl -sI` on the preview): all six headers from `public/_headers` are present. `/_headers`, `/..%2f..%2fpackage.json` and `/favicon.ico` each return 404.
- **Supply chain:**
  - The Gitleaks v8.30.1 `linux_x64` SHA-256 in CI matches the GitHub release asset digest (`551f6fc8…70eb`).
  - `actions/checkout@3d3c42e5…` resolves to tag v7.0.1. `actions/setup-node@8fccf151…` resolves to tag v7.2.0.
  - All npm dependencies are exact-pinned.
- **`.gitleaksignore`** has exactly one fingerprint, `b28d1f5…:docs/brand/content-fixture.md:jwt:72`. I decoded the token myself:
  - header `{"alg":"none","typ":"JWT"}`
  - claims `{"sub":"demo-user","name":"Example User",…}`
  - empty signature

  It is synthetic, as D-104 states.
- **Hosting sources** (fetched 2026-12-04):
  - Vercel Terms §4: "You shall only use the Services under a Hobby plan for your personal or non-commercial use." The ADR's claim holds, but the support is in the Terms, not the cited Hobby docs page.
  - Cloudflare preview `X-Robots-Tag: noindex` default, the apex-domain zone requirement, `_headers` not applying to Functions (limit 100 rules), and the `out` build directory are all confirmed.
- **Not run:**
  - **Lighthouse.** It is not installed, and `npx` would download an unpinned package. I did not add it without approval. See M3 for a byte-based measurement instead.
  - **Local gitleaks.** Not installed. I relied on the CI `secrets` job.
  - **Firefox, WebKit and screen-reader testing.** Not done.

## Findings

### Critical
None.

### High
None.

### Medium

**M1. Nothing stops a launch build from indexing placeholder pages.**
- **Location:** `src/lib/metadata.ts:18`, `src/app/sitemap.ts:20`, `src/app/page.tsx:4`, `src/app/about/page.tsx:4`, `src/app/contact/page.tsx:4`, `src/app/experience/page.tsx:6`
- **Evidence:**
  - Only catalog and tool entries carry `placeholder`.
  - Home, About, Contact and Experience render `[PLACEHOLDER: …]` copy, but they call `pageMetadata(pages.x)` without `placeholder`.
  - With `SITE_INDEXABLE=true`, these pages become `index, follow` and are added to the sitemap.
  - The Experience list is entirely placeholder entries, but it is not itself marked as one.
- **Fix:** Add a launch guard. In `harden-export.mjs` (or a separate postbuild check), fail the build when `SITE_INDEXABLE=true` and any `out/**/*.html` contains `[PLACEHOLDER:`. Also mark the four static pages `placeholder: true` in `pages`, until approved copy lands.

**M2. The launch-mode SEO path is untested.**
- **Location:** `tests/e2e/smoke.spec.ts:83-99`, `tests/e2e/smoke.spec.ts:165-177`
- **Evidence:** Every test runs a pre-launch build, so nothing checks what happens with `SITE_INDEXABLE=true`:
  - sitemap contents
  - the robots `Sitemap:` line
  - canonical tags on the real origin
  - placeholder detail pages and the 404 staying `noindex`
  - the `SITE_URL` validation errors in `src/lib/site.ts:4-24`

  ADR-002 makes claims about this path that no check verifies.
- **Fix:**
  - Add Vitest cases that set env (`vi.stubEnv` plus a dynamic import of `site.ts`, `sitemap.ts`, `robots.ts` and `metadata.ts`) and assert:
    - sitemap URLs exclude placeholder entries
    - robots includes `Sitemap:`
    - `placeholder: true` yields `index: false`
    - each invalid `SITE_URL` form throws
  - Optionally add a second CI build with `SITE_INDEXABLE=true SITE_URL=https://preview.invalid` that runs only the SEO assertions.

**M3. The e2e console filter hides failed subresources, and the JS budget is unmeasured.**
- **Location:** `tests/e2e/smoke.spec.ts:38-44`
- **Evidence:**
  - `!message.text().startsWith("Failed to load resource:")` drops every 4xx/5xx subresource error on every route, not only on the intentional 404 document.
  - Content pages render fully without JS, so a missing extracted `/_site/scripts/*.js` or chunk on a content page would still pass every assertion.
  - Separately, the home page pulls ≈182 KB gzipped JS (summed per-file gzip of its unique script `src`s) to render one heading and one paragraph. The tool page pulls ≈184 KB.
  - ADR-001 names "excessive client JS" as the trigger to revisit the framework choice, but nothing measures it.
- **Fix:**
  - Replace the console filter with `page.on("response")`, recording any `status() >= 400` except the main document on the 404 route. Assert the list is empty.
  - Add a byte budget check to CI: sum gzipped JS per HTML page from `out/`, fail above a documented threshold (for example 200 KB now, tightened later), and record the number in STATUS.
  - Add pinned Lighthouse CI if approved.

### Low

**L1. The export-hardening invariant is asserted only indirectly.**
- **Location:** `tests/e2e/smoke.spec.ts:53-56`
- **Evidence:** The test checks only that the CSP *contains* `script-src 'self'` and that `nosniff` is set. Nothing asserts that `out/` is free of executable inline scripts. That only shows up as a hydration failure on the tool page.
- **Fix:**
  - Add a unit or postbuild test that parses `out/**/*.html` with parse5 and asserts zero inline scripts (other than JSON).
  - Assert that every response header equals the value parsed from `public/_headers`. This catches a weakened CSP such as `script-src 'self' 'unsafe-inline'`, which the current `toContain` would accept.

**L2. The primary nav has no current-page indication.**
- **Location:** `src/app/layout.tsx:17-21`
- **Evidence:** `nav a[aria-current]` count is 0 on every page.
- **Fix:** Use a small client `NavLink` with `usePathname()` that sets `aria-current="page"` and gives prototypes a styling hook.

**L3. Without JS, the tool shows "Loading the tool…" forever.**
- **Location:** `src/tools/components.tsx:8-11`
- **Evidence:** With `javaScriptEnabled: false`, main ends at "Category: Text / Loading the tool…".
- **Fix:** Add `<noscript><p>This tool runs in your browser and needs JavaScript.</p></noscript>` on the tool page.

**L4. Unit tests pin the fixture state, not the invariants.**
- **Location:** `tests/unit/catalog.test.ts:9-25`, `tests/unit/tools.test.ts:8-22`
- **Evidence:** `toHaveLength(2)`, `placeholder === true` and `^\[PLACEHOLDER:` are all required. The first approved entry will fail CI, which pushes people to edit the test at the same moment the content changes.
- **Fix:** Assert the invariants instead:
  - slug format and uniqueness
  - `placeholder === true` ⇔ text contains `[PLACEHOLDER:`, in both directions, so unflagged placeholder text fails
  - every `available` tool has a loader

**L5. Maintainability: restyling needs edits to shared files.**
- **Location:** `src/app/layout.tsx:14-33`, `src/components/content.tsx:18,46`, `src/styles/global.css:17-25`
- **Evidence:**
  - Structure uses inline Tailwind utilities (`border-b border-line`, `page-width py-4`, `space-y-4`, `font-medium`).
  - The type scale (`1.75rem`, `1.25rem`, weight `650`) is hard-coded in `global.css` rather than tokens.
  - Each of the three prototypes must therefore edit `layout.tsx`, `content.tsx`, `global.css` and `tokens.css`. The last is a shared file under AGENTS rule 5.
- **Fix:**
  - Give structural elements semantic class names (`.site-header`, `.site-nav`, `.site-footer`, `.entry-list`, `.placeholder-flag`) styled in one CSS layer.
  - Move the type scale into `tokens.css`.
  - Document in ARCHITECTURE that a prototype overrides only `tokens.css` plus one prototype stylesheet.

**L6. Canonical and OG URLs point at `https://example.com` in pre-launch and preview builds.**
- **Location:** `src/lib/site.ts:1-2`, `src/lib/metadata.ts:17-31`
- **Evidence:** `out/index.html` has `<link rel="canonical" href="https://example.com/"/>`. The pages are noindex, so the SEO risk is low, but link unfurls and shared previews advertise a foreign domain.
- **Fix:** Omit `alternates.canonical` and `openGraph.url` when `SITE_URL` is unset.

**L7. Headers have room for cheap hardening and caching.**
- **Location:** `public/_headers:1-7`
- **Evidence:** There is no `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy` or long-lived `Cache-Control` for immutable `/_next/static/*` and content-hashed `/_site/scripts/*`.
- **Fix:**
  - Add `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Resource-Policy: same-origin` to `/*`.
  - Add `/_next/static/*` and `/_site/scripts/*` rules with `Cache-Control: public, max-age=31536000, immutable`.
  - Teach `preview.mjs` to apply path-scoped rules. It currently flattens all indented lines into one map (`scripts/preview.mjs:8-13`), so a second rule block would silently be merged.

**L8. There is no favicon.**
- **Location:** `public/`
- **Evidence:** `/favicon.ico` returns 404. Real browsers request it on every first visit. Headless Chromium does not, so the tests never see it.
- **Fix:** Add a placeholder `src/app/icon.svg`, or a neutral favicon pending brand.

### Nits
- **N1.** `out/404.html` emits two robots metas (`noindex` and `noindex, nofollow`). `smoke.spec.ts:96` uses `.first()`, which hides the duplication. Rely on the single `metadata.robots` value only.
- **N2.** After the skip link, `<main tabIndex=-1>` shows a 2px ring around the entire content area (screenshot evidence). Consider `main:focus:not(:focus-visible)`, or a subtler style. This is a brand decision.
- **N3.** `smoke.spec.ts:139` emulates `reducedMotion: "reduce"` but asserts nothing about motion. Either assert that no animations or transitions run, or remove the emulation so it doesn't imply coverage.
- **N4.** The error text "between 1 and 4096" (`encode.ts:6`) is inconsistent with the hint "up to 4,096" (`text-encode.tsx:32`). Lone surrogates are silently replaced with U+FFFD (`"a\uD800b"` → `Ye+/vWI=`), so a note in the tool copy would help.
- **N5.** CI uses `node-version: "22"`, which floats. Consider `.nvmrc` or a full version for reproducibility.

## Verified OK
- **Architecture:**
  - The trade-offs are honest.
  - Static export with Cloudflare Pages is well justified.
  - The hosting claims check out against their sources. The Vercel claim is supported by the Terms §4 rather than the cited docs page; cite `/legal/terms` first.
- **CSP:**
  - No `unsafe-inline` or `unsafe-eval`; `default-src 'none'`.
  - Inline bootstrap extraction keeps order and works under client navigation, with no violations observed.
- **Runtime:** no third-party requests; system fonts only, with no font files or services.
- **CI:**
  - `permissions: contents: read` and `persist-credentials: false`.
  - SHA-pinned actions that match their tags.
  - Checksum-verified Gitleaks with `--redact`.
  - No secrets are referenced.
- **Dependabot:** covers npm and Actions.
- **Tools platform:**
  - The tool is client-only, with no network.
  - Length validation is enforced before encoding.
  - The tool loads through a lazy dynamic import.
  - `role=alert` and `role=status` are used correctly.
  - The loader map is type-checked against available slugs.
- **Accessibility:**
  - Skip link, landmarks (header/nav "Primary"/main/footer), `lang="en"`, labelled controls and `aria-describedby`.
  - axe runs on every route at two widths with no disabled rules or suppressed tags.
- **Content:**
  - Every catalog and tool entry is a clearly marked placeholder.
  - I found no fabricated personal facts, contact details or employer information in `src/` or the PR docs.
  - The visible "Placeholder" label renders on detail and list pages.
- **SEO (pre-launch):**
  - Every page is `noindex, nofollow`.
  - `robots.txt` allows crawling, so the directive can be seen.
  - The sitemap is empty, with no `Sitemap:` line.
- **Preview server:** rejects path traversal and hides `_headers`.
