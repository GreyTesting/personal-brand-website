# Cycle 02.5 assurance critique (P04 Lantern)

- **Date:** 2026-12-05
- **Target:** `http://127.0.0.1:4300`, the Preview Server terminal (`node scripts/preview.mjs` in `~/personal-brand-website`, export built at 00:50 from the PR #11 site code). I did not stop or rebuild it.
- **Method:**
  - the `web-design-guidelines` skill (pinned `command.md`, SHA-256 `d246b026…`), invoked in this Claude Code session
  - my own Playwright probes:
    - raw-HTML metadata per route, which is what crawlers fetch
    - computed interaction CSS at 390 px touch and 1280 px
    - tool states (empty, error, long input, denied clipboard)
    - screenshots, kept outside the repo
- **Scope:** new findings only. Everything verified in PR #11 and PR #12 is not repeated here: axe, 44 px targets, keyboard and menu trap, reduced motion, 200% text, CSP, D-024, the JS budget.
- **Routes:** `/`, `/about/`, `/experience/`, `/projects/`, `/projects/ledger-of-changes/`, `/tools/`, `/tools/token-inspector/`, `/tools/text-encode/`, `/writing/`, `/writing/threat-models-for-small-teams/`, `/contact/`, `/colophon/`, `/security/`, and a 404.
- **Performance reference:** the hosted LHCI baseline (D-032): Lighthouse 13.6.0, 5 runs, medians.
  - Home: LCP 978 ms, TBT 67 ms, CLS 0.0003.
  - Project: LCP 1,000 ms, TBT 68 ms.
  - Accessibility and SEO are 1.00 on both.
  - Nothing in this critique changes that picture; no performance findings.
- **Counts:** Critical 0 · High 0 · **Medium 1** · **Low 6** · Nit 4

## What is already right (checked, no finding)
- **Metadata per route** (raw HTML):
  - every route has a unique `<title>` (0 duplicates) and a unique description
  - `lang="en"` and exactly one `h1`
  - an absolute canonical equal to `og:url`
  - pre-launch `noindex, nofollow` everywhere
  - the 404 returns HTTP 404 with `noindex`, no canonical, and links back to Home, Projects, Tools and Writing
- **Hover and pressed states:**
  - text buttons, the primary button and nav links all change colour or underline on hover
  - `.primary-button:active` and `a:active` are defined
  - `::selection` is themed
  - `touch-action: manipulation` and `overflow-wrap: anywhere` are set on text
- **Token inspector:**
  - empty submit shows "Paste a token to decode it." and returns focus to the field
  - an invalid token gives an inline `role="alert"` error, `aria-describedby` pointing to the limit and the error, and focus back on the input
  - output `pre` blocks are focusable (`tabindex=0`) and labelled ("Decoded header" / "Decoded payload")
- **Base64 tool:**
  - empty submit gives an alert ("Enter between 1 and 4096 characters.") with focus on the input
  - 4,000 × "€" encodes to 16,000 characters inside a read-only textarea, with no page overflow at 360 px
- **Long strings:** a 3,000-character claim and a 400-segment URL caused no page-level horizontal overflow at 360 px or at 1280 px.

## Findings

### Medium
**M1. The Token inspector rejects the two most common paste formats** (`/tools/token-inspector/`, `src/tools/decode-token.ts`)
- **Evidence:** the sample token prefixed with `Bearer ` gives "That isn't a valid token. A token has three parts separated by dots." The same token with a line break after the first dot (as copied from logs or wrapped terminals) gives the same error. Only leading and trailing whitespace is tolerated.
- **Problem:** this is the site's only real (non-placeholder) tool. Pasting straight from an `Authorization` header or a wrapped log line fails, with an error that doesn't name the cause.
- **Fix:** before validating, strip an optional case-insensitive `Bearer ` prefix and remove all whitespace inside the token. If the input still fails, name the likely cause (for example "Remove the 'Bearer' prefix"). Add unit cases for both formats.
- **Source:** skill rules "Error messages include fix/next step" and "User-generated content: anticipate short, average, and very long inputs"; P04 probe.

### Low
**L1. Long claim values become a 25,000 px horizontal scroll** (Token inspector output, `src/tools/token-output.tsx` / `tools.css`)
- **Evidence:** the payload `pre` measured `scrollWidth` 25,483 against `clientWidth` 418 at 1280 px, with `white-space: pre`. The page itself does not overflow.
- **Problem:** long JWT claims (URLs, scopes, embedded JSON) are unreadable without long sideways scrolling, especially by keyboard.
- **Fix:** `white-space: pre-wrap; overflow-wrap: anywhere` on the output `pre`. Keep the scroll container for real code.
- **Source:** skill rule "Text containers handle long content".

**L2. The full-screen mobile menu lets scroll chain to the page** (`src/styles/shell.css:172`, `.mobile-menu[open]`)
- **Evidence:** computed `overscroll-behavior` on the dialog is `auto`. The only guard is `body:has(.mobile-menu[open]) { overflow: hidden }`, which iOS Safari historically does not honour for touch scrolling. I have not verified this on a device.
- **Fix:** add `overscroll-behavior: contain` to `.mobile-menu[open]`, then verify on iOS Safari at Gate B.
- **Source:** skill rule "`overscroll-behavior: contain` in modals/drawers/sheets".

**L3. A clipboard failure gives no way forward** (`src/tools/copy-result.tsx`)
- **Evidence:** with clipboard permission denied, the status reads "Couldn't copy the result." and nothing else.
- **Fix:** "Couldn't copy. Select the result and copy it manually."
- **Source:** skill rule "Error messages include fix/next step".

**L4. Articles and projects are typed as `website`** (`src/lib/metadata.ts`)
- **Evidence:** `/writing/threat-models-for-small-teams/` has `og:type=website`, no `article:published_time`, and no `<time datetime>` in the page.
- **Fix:** `og:type=article`, plus `article:published_time` and `<time datetime>` once the owner approves dates. Leave them absent while dates are placeholders.
- **Source:** P04 (SEO metadata).

**L5. Index descriptions are thin** (`src/lib/site.ts` page descriptions)
- **Evidence:** "About Callum Grey." (18 characters), "The personal website of Callum Grey." (36) and "Contact information for Callum Grey." (36). Search snippets will fall back to page text.
- **Fix:** owner-approved descriptions of 110–160 characters per page before launch. This is copy, so owner-gated (AGENTS rule 1).
- **Source:** P04 (SEO).

**L6. No structured data identifies the person** (all routes)
- **Evidence:** 0 `application/ld+json` blocks.
- **Fix:** at launch, add a `Person` JSON-LD on Home (name, url, `sameAs` with only approved profiles), served as a same-origin static file or as non-executable JSON under the existing CSP. The CSP has to be checked first.
- **Source:** P04 (SEO; brand-name queries).

### Nit
- **N1. Correction to my PR #12 demo finding.** "Fixed menu needs `env(safe-area-inset-*)`" is moot. The viewport meta has no `viewport-fit=cover`, so browsers already keep content out of the notch areas. Only add insets if `viewport-fit=cover` is ever introduced.
- **N2.** `-webkit-tap-highlight-color` is not set in our CSS. The computed value is transparent in Chromium, but iOS uses its own default grey flash. Set it intentionally (for example `transparent`, which relies on the existing `:active` styles). Source: the skill.
- **N3.** The brand name in the header label and the footer © lacks `translate="no"` (`site-shell.tsx:32,90`), so auto-translation can garble it. Source: the skill.
- **N4.** The Base64 input has no `maxlength`. Validation on submit is correct, but `maxlength="4096"` would stop over-long pastes at the source. Keep the submit message for edge cases. Source: P04.

## Top 5 for Cycle 03
1. M1: accept the `Bearer ` prefix and wrapped tokens, with a specific error.
2. L1: wrap long claim values in the token output.
3. L2: `overscroll-behavior: contain` on the mobile menu, verified on iOS Safari.
4. L3: give the copy-failure message a next step.
5. L4 to L6 before launch: article metadata, approved descriptions, and `Person` JSON-LD (owner-gated copy).

Carried from PR #12 (already tracked): L1 there, the SEO assertions must read the served HTML.
