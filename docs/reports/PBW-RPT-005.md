# PBW-RPT-005: Cycle 03 milestone report (functionality, individuality, refinement)

**Date:** 2026-12-05 · **Main:** `cd46cc1` · **Baseline kept:** `baseline/cycle-02` · **Preview (this Mac only):** http://127.0.0.1:4300, rebuilt from `main`

## 1. Executive summary
Every Cycle 03 group has been delivered, reviewed and merged in nine PRs. The site is measurably more distinctive, and no merge weakened a gate.
- **Defects:** every functional and credibility defect from PBW-RPT-004 is fixed.
- **Figures:** they now carry the lists at real size.
- **Token inspector:** it reasons about trust in plain words.
- **Platform:** it has one source of truth for the site origin and for redirects.

**Independent closing critique (Kestrel).** Kestrel scores Impeccable 26/32, up from 24, and marks 17 of 18 Cycle 02.5 findings resolved. Its verdict: Plotted is *"clearly [more distinctive] on the pages that list work. Not yet on the pages that carry the person."*
- It found no High issues.
- **Two Medium regressions came out of Cycle 03 itself.** Both are small fixes and lead the Cycle 04 list (§4).

**Your decisions:**
- **Token warning wording:** confirm it (§6).
- **About "construction view":** choose A, B or neither (§5).

## 2. Completed and verified work
| PR | Scope | Builder | Independent review (at the final commit) |
|---|---|---|---|
| #13 | Design spec: brief, DESIGN amendments, F4 wording, F11b treatment, content checklist | Saffron (P01) | M00 |
| #14 | **Group A:** F2 figures never un-draw · F3 one note in one place (margin note ≥1024 px, footnote below; links work without JS) · F4 token notes · `Bearer` and wrapped tokens · long-claim wrapping · clipboard recovery · menu overscroll · SEO test on raw HTML | Ember (Claude) | P01 PASS · Lantern APPROVE · **Keel (Codex) APPROVE** |
| #15 | **Group B:** row figures 176 px (128 px beside copy on tablet) · project title in the first screen · Experience rail between entries · readouts measured to their figure · About figure beside its method text · name on the lattice · quieter contact close · **synthetic real-length fixture** (opt-in, never indexed, scanned out of the default build) | Vellum (Claude) | P01 PASS · Lantern APPROVE · **Keel APPROVE** |
| #16 | Content checklist: project titles at most 60 characters | Saffron | M00 |
| #17 | **Group D:** LCP re-measured under D-032 · one rename map for `/insights` · one site-origin setting for canonical and OG | Ember | Lantern APPROVE · **Keel APPROVE** |
| #19 | **Group C:** Tools index (claim once, built tools only) · mobile menu secondary links · intros, labels, inline code, "Next:" links, motion easing · **per-project OG images** built from each figure | Vellum | P01 PASS · Lantern APPROVE · **Keel APPROVE** (combined with #15) |
| #20, #21 | Tool pages no longer shift on load (CLS 0.126 → 0) plus a guard test for both tools | Ember | Lantern APPROVE · Codex review **not performed** (allowance reserved) |
| #22 | OG cards: lattice crosses and an empty headline until a title is approved · plot settle uses `ease` (from your `/review-animations`) | Vellum | P01 PASS · Lantern APPROVE · Codex review **not performed** |
| #18 | **F11b experiment, draft, not merged** | Lathe (Codex) | P01 recommends B · Lantern (cross-provider) sound |

All review reports are in `docs/reports/reviews/`.

**Cycle 02.5 residuals, now closed:**
- **Native Codex skill invocation:** Lathe loaded `fix-layout-shift` as a Codex skill block after a restart.
- **Skill lock, provenance and precedence:** unchanged.
- **LHCI isolation and the Chrome sandbox:** both kept.
- **Lathe's persistent `set -e` approval:** revoked by removing its line from `~/.codex/rules/default.rules`. A backup was kept.

## 3. Before and after
In `docs/reports/cycle-03/before-after/`. All files are metadata-free.

| View | Before | After |
|---|---|---|
| Home, 1280 | `home-1280-dark--before.png` | `home-1280-dark--after.png` |
| Home, 360 | `home-360-dark--before.png` | `home-360-dark--after.png` |
| Projects, 1280 | `projects-1280-light--before.png` | `projects-1280-light--after.png` |
| Project detail, 1280 | `project-detail-1280-dark--before.png` | `project-detail-1280-dark--after.png` |

The closing-critique screenshots are in `docs/reports/cycle-03/critique/`. The full captures (16 routes × 4 widths × 2 themes, before and after) are kept outside the repo.

## 4. Outstanding defects and residual risks
From Kestrel's `docs/reports/cycle-03/closing-critique.md`. None blocks Gate B work.

| ID | Severity | Issue | Proposed fix (Cycle 04) |
|---|---|---|---|
| N1 | Medium | F11a moved the About figure below the fold. The 2.5 s failsafe then completes it before the reader arrives, so About never plots. | Apply the failsafe only to figures in the viewport at load (Minor). Separately, decide whether About's first screen gets a figure back (Material: your call, and it interacts with F11b) |
| N2 | Medium | The Home token preview leads with red "Unsecured" and "Expired" notes, the loudest thing after the hero | On Home only, show the labels in `--ink-2`; keep the full wording in the tool. P01 decides (Minor) |
| N3–N5 | Low | The project-detail readout rule spans the column, contradicting DESIGN §6 and §7.5. The readout touches the title. Row readouts run longer than their figures on desktop | P01 reconciles the spec, then Vellum applies it |
| N6 | Low | The below-the-fold readout font swaps as it scrolls in | Fetch the low-priority font on `load` |
| F7 (part) | Low | Row hover, active and focus states are not yet judged with real-length content | Capture them on the synthetic fixture; P01 gate before Gate B |
| D-033 | Risk | Pages name `callumgrey.dev`, which is not purchased | Before any hosted preview: register the domain (needs your approval) or set `SITE_URL` to the preview host |
| JS | Watch | Home JS has 4.0 % headroom (157,371 B of 163,840 B) | New features must stay small, or the budget is revisited |
| Dependabot #1 | Accepted | Moderate `glob` advisory in `tools/lhci` (dev-only, not reachable) | Monitor; escalate if severity changes |

## 5. F11b: About construction view (your choice: A, B or neither)
**Comparison:** `docs/reports/cycle-03/f11b/`.

| File | What it shows |
|---|---|
| `A-off-*.png` | Today's About page, with one "Show construction" link |
| `A-*.png` | Variant A, opened |
| `B-*.png` | Variant B, labels always on |

Each comes at 1440 and 390 px.

**What B adds:**
- the 13 runs, numbered;
- pen down and pen up;
- the lattice-edge frame;
- a three-line readout (seed, segments, length, attempt 1 of 400, bounding box, runs by kind);
- a plain-language list, "How this figure was built", generated from the same code that draws the figure.

**Recommendation:**
- **Saffron (design): B.** It is "the strongest engineering signal on the site" and uses only the figure's own grammar. A is an acceptable fallback; neither is not recommended.
- **Lantern (cross-provider):** both variants are sound.
  - axe reports 0 violations, and the text alternative matches the drawing at every width.
  - Labels have 6.5–7.0:1 contrast. Nothing animates.
  - There are no CSP violations.
  - 80,072 figures elsewhere were proved unchanged.
  - B gives every reader the full description, which counts for B on accessibility.
- **M00:** I agree with **B**.
  - It answers your individuality objective directly, on the page Kestrel still calls generic.
  - It also fixes N1's "About never plots" in spirit: the drawing explains itself instead of animating.

**If you choose A or B:** I integrate it onto the current About page.
- Lantern's M1: the experiment predates PR #14 and F11a, so it must be rebased and re-proved.
- L1: A's button is inert without JS.
- Saffron approves the "attempt 1 of 400" copy.
- Your selection approves the DESIGN §7.3 exception for About only.

## 6. Token inspector wording (live in the preview; confirm before publication)
At http://127.0.0.1:4300/tools/token-inspector/. Strings in `src/tools/token-copy.ts`; the spec is `docs/brand/cycle-03-brief.md` §3.

**Shown above the input on every visit:**
1. "Runs entirely in your browser. Nothing is sent or stored."
2. "Decoding is not verification. This tool reads what a token says; it doesn’t check the signature or tell you whether any system would accept it."
3. "Don’t paste production tokens or other credentials, even here. Use a test token or the sample."

**Notes, when they apply:**
| Label | Text |
|---|---|
| **Unsecured.** | "The header declares `"alg": "none"`: no signature protects this token, so anyone who handles it can change its contents without detection." |
| **Expired.** | "Its `exp` claim is {YYYY-MM-DD HH:MM:SS UTC}, {relative} ago by this device’s clock." |
| **No expiry.** | "The token declares no `exp` claim. That alone doesn’t make it invalid; the system that issued it decides how long it lasts." |
| **Expiry unreadable.** | "The `exp` claim isn’t a number of seconds, so its expiry can’t be read." |

**Rules:**
- With no notes, no list is shown; the tool never says "looks fine".
- It never uses the words "valid", "safe", "verified", "trusted", "insecure token", "hacked" or "attack".
- The sample deliberately shows Unsecured and Expired.

**Locality, verified by Lantern and Keel:** a marked test token was decoded plain, with `Bearer` and wrapped. In every case it caused 0 network requests and never appeared in local storage, session storage, IndexedDB, cookies, caches, service workers, history or the URL.

## 7. Agent allocation and provider capacity (Option B)
**Claude (implementation and assurance):**
- **Ember:** Groups A and D, plus the CLS fixes.
- **Vellum:** Groups B and C, the fixture and the OG images.
- **Saffron:** design spec and visual gates.
- **Lantern:** assurance on every PR.
- **Kestrel:** closing critique.

**Codex (targeted work and cross-provider review):**
- **Lathe:** the F11b prototype and the native skill demo.
- **Keel:** cross-provider reviews of #14, #17 and #15 with #19 (one combined review), each at its final commit, with delta-only re-checks.

**Capacity:**
- **Remaining:** the Codex weekly allowance is about **8 %**. No capacity was bought.
- **Pending:** cross-provider review was **not performed** for #20, #21 and #22, which are small CLS, test and OG polish PRs. Each was independently reviewed by Lantern (Claude). This is recorded on each PR.
- **Cycle 04 implication:** Codex should be reserved for the F11b integration review and the pre-launch platform review, unless the allowance resets first.

## 8. Quality and performance (main after Cycle 03)
- **Checks:** lint, typecheck, 95 unit and 158 Playwright tests pass. CI (quality, secrets, Lighthouse) is green on every merge.
- **Accessibility:** axe reports 0 violations on 12 routes × 360/768/1280/1440 × both themes, default and synthetic builds.
- **Reduced motion:** 0 animations.
- **LCP (D-032):**
  - Hosted LHCI 13.6.0, median of 5: Home 962–995 ms, project page 953–994 ms across the merges. CLS is about 0. Accessibility and SEO score 1.00.
  - Applied-throttling cross-check: Home 1,828 ms, project page 1,564 ms. The 2.5 s target is met on both bases.
- **Security:** CSP is unchanged, with no `unsafe-inline`. There are no third-party requests and no trackers. `npm audit` reports 0 high. The synthetic content can never ship or be indexed: guards plus a scan of 69 fixture strings, all tested by mutation.

## 9. Your content and asset requirements (for Gate B)
The full checklist is `docs/brand/content-requirements.md`. It invents nothing.

**Seven decisions come first:**
1. **Project and tool slugs.** Each slug is also the figure's seed, so it is permanent.
2. Name employers, or describe them.
3. Public email address: yes or no.
4. Profile links.
5. Domain (D-033).
6. Build the text hasher, or drop it.
7. F11b.

**Then, per page:** role line, intro, About approach (3 × 60–120 words), security sentence, experience entries (title, organisation, dates, scope), projects (title **≤ 60 characters**, summary, role, year, links), articles, contact and profile links.

**Keep out of the repo:** raw CVs, private documents, unapproved photos, phone, address.

**Send it privately to M00,** not in a public issue or PR comment.

## 10. Readiness for Cycle 04
**Ready.** The engineering and design system is stable and well guarded, and further individuality now depends mostly on **your content** and the **F11b decision**.

**Proposed Cycle 04 (pre-Gate B refinement):**
1. N1 and N2 fixes; P01 reconciles N3–N5.
2. F11b integration, if chosen.
3. Real content once supplied, replacing placeholders page by page with P01 gates.
4. F7 row states on the fixture.
5. Kestrel's Material ideas, only if you want them:
   - give About's first screen a figure back;
   - carry the lattice into type on the figure-free pages.
6. A pre-launch review, once a domain and hosting decision exists.

## Commits and PRs
**PRs:** #13 `628780d` · #14 `d0bf802` · #16 `c0452f2` · #17 `f2cfd54` · #20 `12dab0b` · #21 `5686ddd` · #15 `830b231` · #19 `840db3e` · #22 `8307c5d` · #18 draft (`cd2c11c`, not merged).

**Docs:** `96fe5b7`, `2e411a9` (D-033), `67b838a`, `e1f973f`, `cd46cc1`.
