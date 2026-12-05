# PBW — Cycle 02.5 Capability & Readiness Report (PBW-RPT-004)

**Date:** 2026-12-05 · **Main:** `9828955` (PR #12) plus docs · **Baseline tag:** `baseline/cycle-02` → `2a74a9d` · **Preview (this Mac):** http://127.0.0.1:4300

## 1. Executive summary
The tooling pass is complete and no website code changed.
- **Skills.** Four vetted design skills are installed project-scoped, pinned and hash-locked. Claude Code and Codex both discover them, and agents used them in real reviews.
- **Lighthouse CI.** It now runs in CI, isolated, with Chrome's sandbox on.
- **Maestri.** It has a persistent preview terminal and live desktop and mobile portals, wired to an independent critic.
- **Critique.** An independent creative critique and an assurance critique covered all 14 routes, and the design owner gave a disposition on every finding.
- **LCP result.** A controlled comparison showed that the "2.7 s LCP" behind D-031 was mostly a Lighthouse 12.8.2 simulation artefact (D-032). On the hosted LHCI 13.6.0 baseline, Home is 0.98 s and the project page 1.00 s.

**Recommendation: ready for Cycle 03.** No blocking defects were found. The main constraint is the shared Codex weekly allowance: 19% is left, and both implementers (Lathe, Keel) use it.

## 2. Baseline (recoverable)
- **Code.** `main` was clean at `2a74a9d` (Cycle 02 complete) and is tagged and pushed as `baseline/cycle-02`.
- **Stack.** Next.js 16.5 static export, React 19.3, TypeScript 6, Tailwind 4 plus Plotted tokens, Vitest, Playwright with axe, and GitHub Actions (`quality`, `secrets`, now `lighthouse`).
- **Routes.** 12 page routes plus 404, `/insights` redirects, and two client-only tools.
- **Responses.** All return 200 (the 404 page returns 404). The only console error is the expected 404 resource on the 404 page.
- **Screens.** `docs/reports/cycle-02-5/baseline/`: desktop Home and About, mobile Home and project.
- **Agreed before this pass.** Cycle 03 items from PBW-RPT-003 (LCP, rename-map dedupe, site origin, "Next article" spacing) plus the D-031 launch requirement.

## 3. Already configured before this pass
- Maestri skills: messaging, manager, portal, workspace, computer, routines.
- Claude.ai connectors (Drive, Gmail and others): unused for this project and kept that way.
- Codex `node_repl` and `computer-use` MCP.
- `gh` CLI.
- Playwright and axe.
- Isolated Lighthouse 12.8.2: now superseded for comparisons (D-032).

## 4. Newly installed or configured
| Capability | Where | Status |
|---|---|---|
| **Impeccable**: structured critique and audit | `.agents/skills/impeccable` (21 instruction files, Apache-2.0) | Installed. CLI, global binary, hooks, live/CSP patcher and DESIGN-writing commands excluded |
| **Emil Kowalski**: motion craft | 6 skills incl. `review-animations`, `fix-layout-shift` (MIT) | Installed. Scripts and the taste-writer excluded. `review-animations` is user-invoked only: type `/review-animations` |
| **Anthropic frontend-design**: individuality and composition | `.agents/skills/frontend-design` | Installed |
| **Vercel web-design-guidelines**: independent UI review | `.agents/skills/web-design-guidelines` (pinned rules snapshot, no runtime fetch) | Installed |
| Skill governance | `.agents/skills.lock.json` with SHA-256 lock and test; `.claude/skills` symlinks; `AGENTS.md` precedence (AGENTS/DESIGN override every skill); binding overrides in `.agents/skills/README.md` | Done |
| **Lighthouse CI 0.16.1** | Separate CI job from an isolated `tools/lhci` lockfile. 5 runs, median. Filesystem and artifact only, never public storage. Chrome sandbox kept | Done. Accepted residual: 4 moderate `glob` advisories (Dependabot alert #1, vetted, not exploitable on our path) |
| New persistent tests | Zero console errors and zero failed requests on every route; SEO baseline per route | Done (one gap: SEO test should read the raw HTML, tracked) |
| Maestri **Preview Server** | Native Shell terminal on the canvas serving `main` at :4300; survives this session | Done |
| Maestri **portals** | "Site · Desktop" (1280×800) and "Site · Mobile" (390×844), wired to M00 and Kestrel | Done |
| Independent critic **Kestrel** (C1, Claude) | Ground floor, read-only role | Done |
| **agent-browser** | — | **Rejected:** duplicates Playwright and portals, global install, unverified binary download, self-promoting instructions |
| Figma MCP, Claude Design, image generation, Context7, GitHub MCP | — | **Not configured.** Figma needs an account and would rebuild a live site. Standalone Claude Design closes 14 Dec. No image tool, and the generated figures are the imagery. Docs reachable directly. `gh` suffices |

**Annotating the site yourself (Maestri Design mode).**
1. Open a "Site" portal on the Ground floor.
2. Switch the portal to Design mode and grab the element you want to comment on.
3. Choose **Add to Annotations** and write your note.
4. Choose **Ask about these annotations**. The note goes to the connected agents (M00 and Kestrel), and M00 routes it to Saffron, Lathe or Keel.

These steps use the labels in Maestri 0.63.3. I could not drive the Design-mode UI from the CLI, so try it once and tell me if anything differs. Portal ropes cannot cross floors; that is why routing goes through M00.

## 5. Evidence that agents used the capabilities
- **Discovery.**
  - Codex CLI 0.174.0 `skills/list` and Claude Code 2.1.337 init inventory both list all 9 project skills (Keel).
  - M00's own session also lists them.
- **Invocation.**
  - Lantern loaded `web-design-guidelines` through the Skill tool and produced real findings.
  - Kestrel loaded `frontend-design` and `impeccable` and tagged every finding by skill.
  - `review-animations` was applied by reading, because of its upstream flag.
  - Lathe (Codex) applied `fix-layout-shift` and `web-design-guidelines` by reading. Its running session predates the install, so native Codex loading is shown by discovery only, not yet by invocation. This closes when Lathe restarts on `main` in Cycle 03.
- **Portals.** Navigate, snapshot (accessibility tree with refs), console logs, resize and screenshot all exercised by M00 and Kestrel.
- **CI.** Hosted runs 47513234955 and 47513624574: `lighthouse`, `quality` and `secrets` all pass.
- **Independent checks.** Lantern verified all 39 vendored files byte-for-byte, confirmed that no excluded file shipped, and ran mutation tests on the new e2e checks.

## 6. Visual critique: summary
Sources:
- `cycle-02-5/creative-critique.md`: Kestrel, independent; 18 findings (High 4, Medium 7, Low 7); 10 screenshots in `cycle-02-5/critique/`.
- `cycle-02-5/p01-disposition.md`: Saffron accepts 20 (including sub-items), marks 1 Material and rejects 2 (with reasons).

**Verdict.** Plotted is the right direction, and its figure system is a real, credible asset. The weakness is that it is only bold where it is large. On desktop lists the figures shrink to 139×96 px stamps, so pages read as a well-set but generic editorial list.

**Top findings:**
1. **F2 (High).** A figure that first appears below the fold can show complete, then erase and replot itself. This is the one motion defect.
2. **F4 (High).** The Home security showcase decodes an `alg: none` token without comment. That is a credibility risk with security-literate visitors.
3. **F1 (High).** Row figures are under-scaled on tablet and desktop, and larger on mobile than on desktop.
4. **F3 (High).** The article sidenote sits 311 px from its reference and is duplicated as a footnote, so screen readers hear it twice.
5. **F6 / F8 / F10 / F11 (Medium):**
   - The project first screen is mostly empty lattice, with the breadcrumb below it.
   - The Experience chamfer reads as an arrow.
   - Readout rules outrun their figures.
   - About repeats the Home hero and leaves a void.

**What must not change:**
- the route grammar
- the honest readouts
- the About and Colophon method copy
- the Token inspector's tone
- the restraint: no cards, glow or gradients
- the instant mobile menu
- the 404 figure

## 7. Quality, accessibility and performance
- **Assurance** (`cycle-02-5/assurance-critique.md`, Lantern): Critical 0, High 0, Medium 1, Low 6, Nit 4.
  - Medium: the Token inspector rejects `Bearer …` and line-wrapped tokens.
  - Low: long claims overflow sideways; the menu lacks `overscroll-behavior: contain`; the clipboard-failure message has no next step; pre-launch SEO gaps (article `og:type` and dates, Person JSON-LD).
- **Accessibility.** axe reports 0 violations on all routes, both themes, 360 and 1280. Reduced motion gives zero animations. Keyboard use and the focus trap pass. Targets are at least 44 px.
- **Performance.** Hosted LHCI 13.6.0 (5-run median, mobile): Home LCP 978 ms, project 1,000 ms. CLS is about 0. Accessibility and SEO score 1.00. JS is at most 155.6 KB gzip, with 5% headroom.
- **D-032.** The 2.5 s launch requirement is now measured on this basis plus an applied-throttling cross-check, and later on the deployed preview.
- **Security.** CSP is unchanged. There are no third-party requests and no trackers.

## 8. Prioritised Cycle 03 backlog
Verification for every item: unit and e2e tests, axe, hosted LHCI, a P01 visual gate for visual items, and a cross-provider P04 review.

| # | Item | Class | Agent · skill · verification |
|---|---|---|---|
| 1 | **F2** Never un-draw a figure: the failsafe marks it drawn | Defect | Lathe · review-animations · Playwright motion test (late-intersection case) |
| 2 | **F3** Anchor the sidenote to its reference; hide the duplicate footnote on desktop | Defect, a11y | Lathe · impeccable audit · e2e position (±8 px) plus accessibility-tree check |
| 3 | **F4** Token inspector flags `alg: none`, expired or missing `exp` in plain words | Defect, credibility | Lathe · unit tests · copy by P01, **owner approves wording** |
| 4 | **LA-M1** Accept `Bearer` and line-wrapped tokens; specific errors. LA-L1 wrap long claims. LA-L3 copy-failure next step | Defect | Lathe · web-design-guidelines · unit and e2e (no horizontal overflow) |
| 5 | **LA-L2** Menu `overscroll-behavior: contain` | Defect, minor | Lathe · e2e computed style |
| 6 | **SEO test on raw HTML** (PR #12 L1) plus the sentence-case override note | Test gap | Keel · mutation test must fail |
| 7 | **F1** Row figures about 176 px high from 1024 px; tablet layout beside the copy | High-value visual | Saffron spec (DESIGN §7.1) → Lathe · frontend-design · P01 gate, D-024 test |
| 8 | **F6** Breadcrumb above the figure; tighter detail cap; title in first viewport at 1280×800 | High-value visual | Saffron → Lathe · e2e geometry |
| 9 | **F8, F10, F11a, F5a/c** Rail chamfer in the gap; readout rule equals figure width; About figure beside the method text; type on the lattice; quieter contact close | Visual refinement | Saffron → Lathe · P01 gate |
| 10 | **F9, F12–F18, "Next article" spacing** | Polish | Lathe · impeccable polish · P01 gate |
| 11 | **LCP re-verification under D-032**; re-assess the theme-script and CSS attribution; rename-map dedupe; site origin for OG and canonical | Platform | Keel · LHCI plus applied throttling |
| 12 | **F7** Synthetic, non-indexed "real-length" preview fixture so states are reviewed before real content | Content readiness | Saffron/Lathe · P01 gate |
| 13 | Per-project OG images from each project's figure | Accepted opportunity | Lathe · build-time, no network |
| — | **Content dependencies (owner):** profile, experience, projects, articles, About and Colophon wording, contact links, real dates (for article metadata), Person JSON-LD data | Owner | Gate B |
| — | **Optional, Material: F11b** About "construction" view (labels on the drawing; needs a DESIGN §7.3 exception) | Owner decision | P01 recommends |
| — | Deferred: contact-sheet page, Colophon seed field, plotted technical diagrams (Material) | Later | — |
| — | Rejected (low value or conflict): F5b rules ending at figure edges; F5d Home-order rethink (Gate A structure); fact sheet beside the figure (D-028); "Replot" control; seeds from role places or years (personal data) | Not doing | — |

## 9. Owner actions and blockers
Nothing here blocks the start of Cycle 03.
1. **Decide F11b:** the About "construction" view. Optional, P01 recommends it.
2. **Approve the wording** of the Token inspector warning line (F4). P01 will draft it.
3. **Codex allowance.** 19% of the weekly limit is left for Lathe and Keel. Cycle 03 will need more than that.
   - Option (a): accept a pause when it runs out.
   - Option (b): let some implementation run on Claude agents, with Codex doing the cross-provider review.
   - Buying more needs your approval and is **not** assumed.
4. **Lathe's persistent "always run `set -e`" approval**, from Cycle 02: keep or revoke.
5. **Before Gate B:**
   - content (profile, experience, projects, articles)
   - monogram trademark check
   - domain (`callumgrey.dev`, no purchase made)
   - hosting and launch approval
6. **Optional:** try Design mode once using the steps above, and run `/review-animations` yourself if you want Emil's skill natively.

## 10. Readiness
**Ready to begin Cycle 03.**
- The baseline is preserved and tagged.
- The tooling is vetted, pinned and proven in use.
- Both critiques are triaged into the ranked backlog above.
- No blocking functional, accessibility or security defects exist.

Recommended order: the defect group (items 1–6) first, then the high-value visual items (7–9) behind P01's visual gate, then polish and platform. Schedule Codex-heavy work around the weekly allowance.

**Reports this cycle:**
- `docs/reports/cycle-02-5/tooling-vetting.md`
- `docs/reports/reviews/P04-PR12-tooling.md`
- `docs/reports/cycle-02-5/creative-critique.md`
- `docs/reports/cycle-02-5/assurance-critique.md`
- `docs/reports/cycle-02-5/p01-disposition.md`
- **Decisions:** D-032
