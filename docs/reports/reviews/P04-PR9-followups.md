# P04 review: PR #9, follow-ups to my PR #7 findings

- **Reviewer:** P04 Lantern (Claude Code). The author is Keel (Codex), so this review is independent.
- **Commit reviewed:** `afcf767e3101bc0ae4aec905d6641398300968a1` (`chore/pr7-followups`), compared with `origin/main` (`ec78ea8`).
- **Where I reviewed it:** a throwaway detached worktree outside the repo (`/private/tmp/claude-501/s/704370562701/scratchpad/pr9.*`), removed afterwards with `git worktree remove`.
- **Date:** 2026-12-04
- **Verdict:** **APPROVE.** Both of my PR #7 findings are fixed, and the slug rename keeps every old URL working.

## Commands run (macOS on an Apple M2, Node v22.17.0)

| Command | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run build` | exit 0 |
| `npm run lint` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm test` | exit 0; 34 passed |
| `PORT=4431 npm run test:e2e` | exit 0; 46 passed |
| `npm audit --audit-level=high` | found 0 vulnerabilities |
| `gh pr checks 9` | `quality` passed (1m25s); `secrets` passed (6s) |
| Stability: `bootstrap.spec.ts` and `writing-redirects.spec.ts` with `--repeat-each 5` | 30/30 passed |

## L1. The bootstrap test now bites: **fixed**

**The new test.** `tests/e2e/bootstrap.spec.ts` replaces the old slow-script test. It works in six steps:
1. Parse the exported tool page and find the last `/_site/scripts/` Flight chunk. It asserts that this chunk is a `self.__next_f.push([1,…` payload.
2. Hold that one response with `page.route`.
3. Wait until every `/_next/static/` framework chunk has finished downloading and the document is `interactive`.
4. After 250 ms, assert that **no framework script has fired its `load` event**, which means none has executed yet.
5. Release the Flight chunk and check that the encoder works.
6. Assert that every framework script executed after the final Flight chunk.

**Mutation (I reproduced it myself).**
- **Change:** in `scripts/harden-export.mjs` I changed `if (lastInlineEnd) {` to `if (false && lastInlineEnd) {`. This leaves the framework chunks `async` in their original position.
- **Rebuild:** `npm run build`. The tool page then had 7 `async` and 0 `defer` framework scripts.
- **Run:** `PORT=4432 npx playwright test tests/e2e/bootstrap.spec.ts --repeat-each 3`.
- **Result: 6/6 failed**, at both 390 and 1280, with:
  ```
  Error: framework scripts executed before the final Flight response
  - Expected  - 1
  + Received  + 9
  ```
- **Restored:** `git checkout -- scripts/harden-export.mjs`, then rebuilt. The test passed 10/10 across both projects (part of the 30/30 run above).

The test now proves the ordering, not just that hydration survives. My PR #7 finding L1 is closed.

## L2. `docs/PROJECT.md`: **fixed**
The page list now reads "Home · About · Experience · Projects · Tools · Writing · Contact".

## Slug rename with old URLs preserved: **verified**

- **Catalog.** `insight-entry-one/two` became `writing-entry-one/two`. The exported Writing index and the sitemap source list only the new slugs.
- **Cloudflare rules.** `public/_redirects` adds 8 explicit 301 rules: `/insights/insight-entry-{one,two}` and `/writing/insight-entry-{one,two}`, each with and without a trailing slash, pointing to `/writing/writing-entry-{one,two}/`.
  - They sit **above** the generic `/insights/:slug` rules, and Cloudflare applies the first matching rule.
  - A new test asserts that position.
- **Fallback pages.** These are generated for the preview and other hosts:
  - `out/insights/insight-entry-*`
  - `out/writing/insight-entry-*`
  - `out/insights/writing-entry-*`

  Each one is script-free and `noindex, nofollow`, and meta-refreshes to the renamed entry. For example, `out/writing/insight-entry-one/index.html` points to `/writing/writing-entry-one/`.
- **No JavaScript needed.** The e2e test follows every old path with JavaScript disabled.

## Findings
**Critical / High / Medium / Low:** none.

**Nit**
- The rename map exists in two places: `public/_redirects` and `previousSlugs` in `scripts/writing-redirects.mjs`. The new rule-order test checks `_redirects` against its own list, so the two can still drift. Consider generating the eight rules from `previousSlugs` at build time, or adding a test that compares the two.
