# P04 review: PR #12, Cycle 02.5 tooling (skills and Lighthouse CI)

- **Reviewer:** P04 Lantern (Claude Code). The author is Keel (Codex), so this review is independent.
- **Commit reviewed:** `ac8c7d0c3ec4f3123032cd5603c317ea00ba85e5` (`chore/cycle-02-5-tooling`), compared with `origin/main` (`2a74a9d`).
- **Where I reviewed it:** a throwaway worktree at `/private/tmp/claude-501/s/704370562701/scratchpad/pr12.*`, removed afterwards. e2e ran on ports 4461 and 4462, and a probe preview on 4463 (stopped).
- **Checked against:** my vetting report `docs/reports/cycle-02-5/tooling-vetting.md`.
- **Date:** 2026-12-05
- **Verdict:** **CHANGES REQUIRED**, for one item: **the hosted `lighthouse` job fails**, because Chrome cannot start on `ubuntu-24.04`. Everything else meets the vetting conditions. There is also one Low (the SEO assertions check the hydrated DOM).

## Checks

| Command | Result |
|---|---|
| `npm ci`, `build`, `lint`, `typecheck` | exit 0 |
| `npm test` | 55 passed (includes the new `skills-lock.test.ts`) |
| `PORT=4461 npm run test:e2e` | 112 passed |
| `npm audit --audit-level=high` (root) | 0 vulnerabilities |
| `npm ci --ignore-scripts --prefix tools/lhci` | exit 0 |
| `npm audit --prefix tools/lhci --audit-level=high` | exit 0: 4 moderate (the known `glob` chain), 0 high or critical |
| `gh pr checks 12` (run `47512870447`) | `secrets` passed, `quality` passed, **`lighthouse` failed** |

## 1. Vendored files

**Hashes: 39 of 39 match my report** (my hash list re-run with `shasum -a 256` against `.agents/skills/`):
- Impeccable: 21 instruction files plus `LICENSE` and `NOTICE.md`.
- Emil Kowalski: 10 files plus `LICENSE.emilkowalski`.
- frontend-design: `SKILL.md` and `LICENSE.txt`.
- web-design-guidelines: `SKILL.md`, `references/command.md` and the MIT `LICENSE` from `web-interface-guidelines@434b7f9` (`6cd1609c…`).

**No extra files.** The only file in `.agents/skills/` outside my list is the project's own `README.md`.

**No excluded files.** `git ls-files` matches nothing for:
- `scripts/impeccable`
- `shifts.cjs`
- `hooks.md`, `live.md`, `live-setup.md`, `doctor.md`, `document.md`
- `learn-taste`
- `agent-browser`
- any `agents/` folder
- `settings*.json` or `hooks.json`

**Licences kept:** Apache-2.0 `LICENSE` plus `NOTICE.md` (Impeccable), MIT (Emil), Apache-2.0 `LICENSE.txt` (frontend-design), and MIT (web-interface-guidelines).

**Lock file:** `.agents/skills.lock.json` records the 5 source commits, which are exactly the SHAs I vetted (`fd00b34`, `f2a50de`, `c82f95b`, `5a37a63`, `434b7f9`). `tests/unit/skills-lock.test.ts`:
- re-hashes every locked file
- fails if any unlisted file appears
- checks that every link is a symlink, that its target is the locked relative path, and that `realpath` stays inside `.agents/skills`

**Symlinks:** all 9 `.claude/skills/*` entries are mode `120000`, have the form `../../.agents/skills/<name>`, and resolve to a folder containing `SKILL.md`.

**Bytes are preserved:** `.gitattributes` has `.agents/skills/** -text -whitespace` (confirmed with `git check-attr`: text and whitespace unset), and `.prettierignore` excludes both skill folders.

**Live evidence:** my own Claude Code session lists all 9 skills, and the `web-design-guidelines` skill loaded from `.claude/skills/web-design-guidelines`, a symlink to `.agents/…`. Its `command.md` SHA-256 is `d246b026…` (see the demo below).

## 2. Precedence and overrides

- **`AGENTS.md`:** a new "Skill precedence" section. The order is the owner, then AGENTS.md, then DESIGN.md, then the other docs, then skills. It says skills cannot authorise dependencies, network calls, hooks, global installs, CSP changes or edits to governed docs.
- **`.agents/skills/README.md`** binds every row of my contradiction table:
  - reduced motion means zero animations (`getAnimations()` empty)
  - the mobile menu opens instantly, and plotting is the only motion
  - no blur, backdrop filter, glass, glow, shadows, gradients or side stripes
  - Martian Mono is for machine data only
  - zero radius, middle dots and information-bearing rules are intentional
  - governed docs and supply chain are protected, and P04 re-vets any update
  - the launcher, scripts, hooks and live modes are absent and must never be downloaded
  - agent-browser is rejected
- **Matches the table:** yes. The "Title Case" rule in the Vercel guidelines also conflicts with DESIGN.md's "Sentence case everywhere". The general precedence rule covers it; adding a bullet to the README would be a Nit.

## 3. Lighthouse CI job

| Condition | Status |
|---|---|
| Separate job | Yes: a `lighthouse` job alongside `quality` and `secrets` |
| Least privilege | Yes. The workflow-level `permissions: contents: read` applies, there are no `secrets.*`, and checkout uses `persist-credentials: false`. |
| Actions SHA-pinned | Yes. `checkout@3d3c42e5…` (v7.0.1), `setup-node@8fccf151…` (v7.2.0) and `upload-artifact@cf430e03…` (v7.0.2) each equal their tag's commit (`gh api …/git/ref/tags/<tag>`). |
| Isolated exact lockfile | Yes. `tools/lhci/package.json` pins `"@lhci/cli": "0.16.1"`, with a committed lockfile installed via `npm ci --ignore-scripts --prefix tools/lhci`. Dependabot covers `/tools/lhci` separately. |
| No root impact | Yes. Root `package.json` and `package-lock.json` are unchanged and the root audit is still 0. The job audits `tools/lhci` separately and fails on high. |
| Upload | Yes. `upload.target: "filesystem"` to `lighthouse/ci`, kept as a 7-day artifact. There is no `temporary-public-storage`, no server and no token anywhere. |
| `numberOfRuns` ≥ 5 | Yes: 5, with median aggregation, on Home and `/projects/ledger-of-changes/` |
| Assertions | Yes. LCP > 2500 ms is a **warn** (D-031). CLS > 0.1, accessibility < 1 and SEO < 1 are errors. `is-crawlable` is skipped, which is correct pre-launch. |
| **Hosted result** | **FAILED** (job `lighthouse`, run `47512870447`), details below |

**The hosted failure**
- Chrome (Playwright `chromium-1255`) aborts at launch with: `FATAL:zygote_host_impl_linux.cc:145] No usable sandbox! If you are running on Ubuntu 23.10+ … disabled unprivileged user namespaces with AppArmor`.
- chrome-launcher then times out: "waiting for dynamic debugging port".
- No report was produced, and the run has **0 artifacts**.
- So the job has never measured anything. The gate it adds (CLS, accessibility, SEO) is not yet proven to work.

## 4. New browser coverage

**What changed in `smoke.spec.ts`**
- `requestfailed` now records **every** failed request, not only scripts and stylesheets.
- The cross-origin check moved after `networkidle`, so late requests are counted.
- New SEO assertions: a non-empty title and description, plus a canonical URL, `og:url`, `og:description` (equal to the description), `og:image` and `twitter:card`.
- A new navigation test reaches every page from the primary navigation, the detail links and the footer, and recovers from a 404.

**Mutation 1, caught.** I appended an aborted same-origin `fetch("/fonts/hanken-grotesk-latin.woff2")` to `out/plotted-ui.js`. The `/contact/` tests failed in all 4 cases (2 themes × 390/1280) with `GET …/hanken-grotesk-latin.woff2 net::ERR_ABORTED`. The previous filter (script and stylesheet only) would have missed it.

**Mutation 2, NOT caught (Low L1).** I removed `<meta name="description">` from the served `out/about/index.html`, and the `/about/` tests **still passed (4/4)**.
- **Cause:** Next's client re-inserts metadata from the RSC payload during hydration.
- A probe on 4463 confirmed it: description count is **1 with JavaScript, 0 without**, and `curl` on the HTML shows 0.
- So the SEO baseline checks the hydrated DOM, not what crawlers and link unfurlers fetch. Lighthouse's SEO audit also runs with JavaScript.

## Findings

**High**
- **H1. The Lighthouse CI job cannot launch Chrome on `ubuntu-24.04`, so the job is red and produces nothing.**
  - **Evidence:** run `47512870447`, job `lighthouse`, failed with "No usable sandbox!" from AppArmor's user-namespace restriction. There are no artifacts.
  - **Fix (either):**
    - (a) Add `--no-sandbox` to `collect.settings.chromeFlags`. This is acceptable here: an ephemeral runner, loading only our own loopback preview, with no secrets.
    - (b) Lift the restriction before measuring: `sudo sysctl -w kernel.apparmor_restrict_unprivileged_userns=0`. This keeps Chrome's sandbox.
  - **I prefer (b)**, or (a) with a comment explaining the trade-off.
  - **Then:** re-run, confirm the 5 runs per URL, the assertion output and the `lighthouse-ci` artifact, and record the first Lighthouse 13.6.0 baseline.

**Low**
- **L1. The SEO baseline assertions check the hydrated DOM, not the served HTML.**
  - **Evidence:** mutation 2 above.
  - **Fix:** assert the description, canonical URL and OG/Twitter tags on the raw response (`request.get(href)` plus parse5, which the bootstrap test already uses), or in a context with `javaScriptEnabled: false`.

**Nit**
- Add "Sentence case everywhere (overrides the Vercel guidelines' Title Case rule)" to `.agents/skills/README.md`, so reviewers don't raise it as a finding.
- `ARCHITECTURE.md` and `tools/lhci/README.md` describe reports "retained as a GitHub Actions artifact". That isn't true until H1 is fixed.

## Skill demonstration: `web-design-guidelines` on `http://127.0.0.1:4300/contact/`

**What I ran**
- I invoked the skill in my Claude Code session through the Skill tool.
- It loaded from `.claude/skills/web-design-guidelines` → `../../.agents/skills/web-design-guidelines`. Its bundled `references/command.md` hashed to `d246b026…` (the pinned value), and it made no network fetch.
- **Inputs:**
  - the rendered HTML from the Preview Server on 4300 (`node scripts/preview.mjs`, serving `~/personal-brand-website` at `2a74a9d`)
  - `src/app/contact/page.tsx`
  - the shared shell and styles it renders through: `site-shell.tsx`, `global.css`, `shell.css`

**Sample findings, in the skill's output format**

```text
## src/styles/shell.css

src/styles/shell.css:172 - .mobile-menu[open] is a full-screen fixed dialog: missing `overscroll-behavior: contain`
src/styles/shell.css:172 - full-bleed fixed menu: no `env(safe-area-inset-*)` padding for notched devices

## src/styles/global.css

src/styles/global.css:72 - `touch-action: manipulation` set but `-webkit-tap-highlight-color` not set intentionally

## src/components/site-shell.tsx

src/components/site-shell.tsx:32,90 - brand name "Callum Grey" (header mark label, footer ©) lacks `translate="no"`

## src/app/contact/page.tsx

src/app/contact/page.tsx:17-24 - email and profiles render as plain text (placeholders); when approved they must be `<a href="mailto:…">` / `<a href>` links
```

**Checks that passed** (skill rules satisfied on this page):
- skip link present
- single `h1`
- `:focus-visible` rings, with an `outline: none` replacement on `.inline-target` and `main`
- the transition lists `color` only and sits inside a reduced-motion guard
- `color-scheme` set per theme
- `theme-color` matches the background in both themes
- `text-wrap: balance` and `pretty` on headings and text
- zoom is not disabled (`width=device-width, initial-scale=1`)

**Overridden by precedence:** the guideline "Title Case for headings/buttons" conflicts with DESIGN.md:72 ("Sentence case everywhere"), so it is not reported. This shows the AGENTS.md precedence rule working as intended.

**Note on status:** these are sample findings that show the skill works. They are not triaged or assigned. The first three are candidate Lows for the Cycle 03 critique.

---

# Re-check: PR #12 at `5a5fc42` (2026-12-05)

- **Delta from `ac8c7d0`:** 2 commits, 2 files.
  - `9093493` "Use the hosted runner's sandboxed Chrome for Lighthouse" changes `.github/workflows/ci.yml`.
  - `5a5fc42` "Record the hosted Lighthouse 13.6.0 baseline" changes `tools/lhci/README.md`.
- **Nothing else changed.** In particular: no test, skill, `AGENTS.md`, `.agents/skills/README.md`, site or package changes.
- **Re-check verdict:**
  - **H1 is fixed.**
  - **L1 and the Nit are not addressed at this head:** the diff contains no change to `tests/` or `.agents/skills/README.md`.
  - **APPROVE as far as the High goes.** L1 (Low) and the Nit remain open. M00 can merge with them tracked, or ask Keel for one more commit first.

## H1: Lighthouse runs in Chrome's sandbox: **fixed**

**Approach.** Instead of the `sysctl` fix I preferred, the job now:
- drops the Playwright browser install
- sets `CHROME_PATH="$(command -v google-chrome)"` to the hosted runner's own Google Chrome, which supports the sandbox on Ubuntu 24.04
- prints its version (`Google Chrome 158.0.8127.88`)

**The sandbox stays on.**
- `git grep no-sandbox 5a5fc42` finds nothing.
- `chromeFlags` is still just `--headless=new`.
- I checked `@lhci/cli@0.16.1`'s `src/` and chrome-launcher's default flags in an isolated scratch install: neither adds `--no-sandbox` implicitly.
- Chrome refuses to start without a usable sandbox unless that flag is given (that is exactly how the previous run failed), so a successful launch means it ran sandboxed.
- This approach is equivalent to the `sysctl` one and is acceptable.

**Hosted runs**

| Run | Head | Jobs | Artifact |
|---|---|---|---|
| `47513234955` | `9093493` | quality ✓, secrets ✓, **lighthouse ✓** | `lighthouse-ci`, 3.84 MB |
| `47513624574` (latest) | `5a5fc42` | quality ✓, secrets ✓, **lighthouse ✓** | `lighthouse-ci`, 3.83 MB |

- **5 runs per URL:**
  - The latest log shows "Running Lighthouse 5 time(s)" for each of the 2 URLs, then "Checking assertions against 2 URL(s), 10 total run(s)".
  - I downloaded the artifact from `47513234955`: 10 JSON and HTML report pairs plus `manifest.json`, five per URL.
  - Each report is Lighthouse 13.6.0, HeadlessChrome 158, `simulate`, mobile, with rtt 150 ms, 1.6 Mbps and a 4× CPU slowdown.
- **Medians from the artifact** match the README baseline exactly:
  - Home: LCP 964 / 978 / 1,005 / 971 / 1,013, median **978 ms**; FCP median 978; TBT 67; benchmark index about 2,640.
  - Project: median LCP **1,000 ms**; TBT 68.
- **Assertions:** CLS, accessibility and SEO passed (performance scores 0.99–1.00).

**Nit:** the runner's Chrome version is not pinned, so it changes with the runner image. The README records 158.0.8127.88 and the job prints the version, which is enough to explain a drift. Keep that line.

## L1: the SEO test against served HTML: **not addressed**
The diff from `ac8c7d0` to `5a5fc42` has no change under `tests/`. The assertions still read the hydrated DOM, so my description-removal mutation would still pass. I did not re-run it, because the test and metadata code are unchanged since I ran it on `ac8c7d0`. The fix stays as recommended: assert on `request.get(href)` HTML, or with `javaScriptEnabled: false`.

## Nit: sentence case named in the skills README: **not addressed**
`.agents/skills/README.md` is unchanged.

## Are hosted LH 13.6.0 (≈1.0 s) and local LH 12.8.2 (≈2.7 s) comparable? **No. The gap is the Lighthouse version, not the hardware or the site.**

I measured both versions on the **same build** (the 4300 Preview Server, `main` `2a74a9d`, which serves the same site code as PR #12), on the same machine (an M2) with the same Chrome (Playwright 1255), 3 runs each, mobile:

| Method | Lighthouse | Home LCP (median) | Home FCP | Project LCP (median) |
|---|---|---|---|---|
| simulate | 12.8.2 | **2,750 ms** (2,750 / 2,805 / 2,643) | 974 ms | 2,660 ms |
| simulate | 13.6.0 | **906 ms** (906 / 907 / 905) | 906 ms | 905 ms |
| devtools (applied throttling) | 12.8.2 | **1,514 ms** (1,536 / 1,461 / 1,514) | = LCP | not run |
| devtools (applied throttling) | 13.6.0 | **1,501 ms** (1,492 / 1,517 / 1,501) | = LCP | not run |

Benchmark index was 2,952–3,156 and load average 4–5.

**Reading it**
- **Same inputs, different version.** Under `simulate`, 13.6.0 reports about a third of 12.8.2's LCP on identical inputs. The hosted 978 ms agrees with my local 13.6.0 result of 906 ms. So **CI hardware is not the cause; the Lighthouse version is.**
- **What the page actually does.** With *applied* throttling (devtools), both versions agree at about 1.5 s, and in every run **LCP equals FCP**.
- **Where 12.8.2 goes wrong.** Its simulated LCP breakdown adds a ~2.3 s "render delay" (TTFB 454 ms plus render delay 2,297 ms) that the real throttled page doesn't show.
- **Conclusion.** The ~2.7 s figures behind the M1 / D-031 discussion were largely an artefact of 12.8.2's simulation model for this page, which may be related to the `font-display: optional` LCP text. 13.6.0's simulation is closer to applied throttling, though still optimistic (0.9–1.0 s against 1.5 s).
- **Caveats:**
  - These are loopback measurements of a static export: there is no real CDN, TLS or network.
  - The earlier attribution experiments (fonts, theme script) were also made under 12.8.2 simulation, so their absolute deltas are suspect too. The direction (fonts mattered most) was not re-tested.

**Recommendations for D-031**
1. Do not compare numbers across Lighthouse versions or throttling methods. Record the tool, its version and the method with every figure. Retire the 12.8.2 numbers as the baseline.
2. Define the Gate B 2.5 s LCP requirement against a named, pinned measurement:
   - the hosted LHCI job (Lighthouse 13.6.0, 5 runs, median), **plus** a devtools-throttled (applied) cross-check, because simulation can be optimistic as well as pessimistic;
   - and, once deployed, a measurement against the real Cloudflare preview URL.
3. On the current evidence, Home meets 2.5 s under both 13.6.0 simulation (978 ms hosted) and applied throttling (about 1.5 s local). D-031's "miss" should be re-worded as "a measurement artefact under Lighthouse 12.8.2 simulate; re-confirm on a deployed preview at Gate B", rather than treated as a real regression.

## Checks at the latest head
`gh pr checks 12` at `5a5fc42` (run `47513624574`): `quality` passed, `secrets` passed, `lighthouse` passed. I did not repeat the local full suite: the delta touches only the CI workflow and an LHCI README, and the site, tests and packages are unchanged since my full local run on `ac8c7d0`.
