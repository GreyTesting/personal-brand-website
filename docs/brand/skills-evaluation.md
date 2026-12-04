# Skills evaluation and project design language

Owner: P01 (Creative Director). Cycle 00. Date: 2026-12-04.

Nothing below was installed. Each repository was inspected via `gh api` and a shallow `git clone --depth 1` into a session scratch folder outside this repository. No scripts were run, no `npm`/`npx` command was executed, and no hook or plugin was registered. "Adopt" in this document means *we take the written guidance as a reference for our own docs and reviews*, never that the package gets installed. Any future install needs a separate decision, a pinned SHA and an entry in `docs/SKILLS.md`.

## Summary

| Candidate | Owner (verified) | Commit inspected (HEAD of default branch) | Commit date (UTC) | Licence | Recommendation |
|---|---|---|---|---|---|
| `anthropics/skills` → `skills/frontend-design` | `anthropics` (GitHub Organization, Anthropic) | `6e83444ffacecd38b93d1be8381967de84a427f6` (last change to the skill folder: `41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f`, 2026-09-03) | 2026-12-01 23:11 | Apache-2.0 (`skills/frontend-design/LICENSE.txt`; no repo-level licence detected by GitHub) | **Adopt partially** (as reference text) |
| `pbakaus/impeccable` | `pbakaus` (User; Paul Bakaus) | `63469aab280ac4e0829ef97f85f7a224c85569ca` | 2026-12-04 04:33 | Apache-2.0 | **Adopt partially** (reference text only; reject the CLI, binary engine and hooks) |
| `emilkowalski/skills` | `emilkowalski` (User; Emil Kowalski) | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | 2026-12-02 15:34 | MIT | **Adopt partially** (motion and interaction guidance; reject scripts) |
| `vercel-labs/agent-skills` → `skills/web-design-guidelines` | `vercel-labs` (GitHub Organization, Vercel Labs) | `5a37a6329fbad3666c3207392a6a7c0110e92efb` (last change to the skill folder: `53b6e3ddf96b3fa83af97b1783ed805b582ad3a7`, 2026-11-09) | 2026-11-20 19:19 | MIT (stated in README; no `LICENSE` file, GitHub reports none) | **Adopt** as the review checklist (instructions only) |
| `vercel-labs/agent-browser` | `vercel-labs` (GitHub Organization) | `d4dff9dfdb2656785d3e3ede9ae89f28c06b8c7d` | 2026-12-04 06:12 | Apache-2.0 | **Reject for now**; refer to P03/P04 if browser automation beyond Playwright is ever needed |

Licence note: licence status of `anthropics/skills` and `vercel-labs/agent-skills` should be confirmed by P04 before any file from them is copied into this repository. We copy no text from any of them; we only summarise principles in our own words.

## 1. `anthropics/skills`: `frontend-design`

- **Contents:** one `SKILL.md` (about 9 KB) and an Apache-2.0 `LICENSE.txt`. Pure instructions. No scripts, no network access, no hooks.
- **Risk:** none found.
- **Useful for us:**
  - Ground the design in the subject's own world, not the category default.
  - "Spend your boldness in one place." One memorable element per page; everything around it is quiet.
  - It names the clusters that generated design falls into: warm cream with terracotta; near-black with one acid accent; broadsheet hairline columns; the SaaS card kit; template chrome (all-caps eyebrows, middle-dot meta strings, spaced em-dash labels, monospace for small labels, `→` on every link). We treat these as defaults to avoid unless a brief explicitly earns one.
  - Numbered markers only when the content really is a sequence.
  - One orchestrated motion moment beats scattered entrance fades.
  - Copy is part of the design: sentence case, plain verbs, controls named by what they do.
- **Not useful:** its process advice duplicates what our briefs already specify.
- **Recommendation:** adopt partially, as cited principles in `docs/DESIGN.md`. Do not install.

## 2. `pbakaus/impeccable`

- **Contents:** a large monorepo (Rust crates, a CLI published to npm, browser extension, VS Code and Cursor plugins, 45 reference playbooks copied into about 20 agent-specific folders, test fixtures).
- **Executable parts and risks:**
  - `skill/scripts/impeccable` is a shell launcher that **downloads a prebuilt engine binary on first run** (verified against `engine-checksums.txt`, pinned engine 0.1.35). It is still an opaque native binary.
  - The repo's `.claude/settings.json` registers `SessionStart`, `PostToolUse(Edit|Write)` and `Stop` **hooks** that execute that binary on every edit. Installing it would run third-party native code automatically inside our sessions.
  - "Live mode" injects an overlay into a running dev server and runs a `package.json` script with the user's permissions.
  - `skill/scripts/live-browser*.js` and a bundled `modern-screenshot.umd.js`.
  - The README asks users to `npx impeccable login`.
- **Useful for us (reference text only):** `skill/reference/craft-floor.md` is an excellent quality floor: contrast checks, spacing rhythm (more space above a heading than below), type floors (body measure 65–75ch, tracking no tighter than −0.04em), state coverage, theming browser surfaces (selection, caret, focus ring, underline offset), and a refusal list: identical card grids, hero-metric templates, eyebrows above headings, decorative section numbers, gradient text, decorative glass, side-stripe borders, monospace as a "technical" costume, unicode glyphs as icons, and picking light or dark by category habit instead of by the reader's real situation.
- **Conflicts with our brief:** its Codex appendix recommends 12–16px card radii and pills for small controls. Our `DESIGN.md` rejects pill clutter and over-rounded containers, so our brief wins.
- **Recommendation:** adopt the reference principles partially. **Reject the CLI, engine binary, hooks and live mode.** They are unnecessary for a static personal site and they put unreviewed native code in the agent loop.

## 3. `emilkowalski/skills`

- **Contents:** 21 skill folders, almost all `SKILL.md` plus `RECIPES.md`/`CATALOG.md` Markdown. Also a plugin manifest and icon.
- **Executable parts and risks:**
  - `skills/fix-layout-shift/scripts/shifts.cjs` runs Playwright against routes, records video and can save a signed-in `storageState` file. It needs `playwright-core`, Chrome and `ffmpeg`. Its latest commit says it fixed Snyk findings. We don't need it.
  - Stray 46-byte file `skills/fix-layout-shift/Untitled` (plain ASCII). Harmless, but shows the folder is not curated.
  - `README` recommends `npx skills@latest add …` (unpinned). We won't use that.
- **Useful for us:**
  - *emil-design-eng*: decide whether something should animate from how often people will see it. Never animate keyboard-initiated or very frequent actions. Every animation needs a purpose (spatial consistency, state, explanation, feedback). Prefer ease-out with custom curves; never `transition: all`; nothing scales from 0; press feedback on `:active`.
  - *apple-design*: respond on press, motion starts from the current value, interruptible, honour reduced motion.
  - *review-animations* `STANDARDS.md`: a useful review rubric for P04.
- **Not useful:** springs, gestures, drag and sheets. This is a content site with no gesture-driven UI.
- **Recommendation:** adopt partially as motion and interaction principles. Reject the scripts. Do not install.

## 4. `vercel-labs/agent-skills`: `web-design-guidelines`

- **Contents:** `SKILL.md` plus `references/command.md` (191 lines), a pinned snapshot of `vercel-labs/web-interface-guidelines` at `434b7f91364665f2f733b310ec54809bf8f37937`. The skill explicitly says not to fetch rules from the network. I checked the published digest: `shasum -a 256 references/command.md` gives `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`, which **matches** the SHA-256 in `SKILL.md`.
- **Risk:** none in the skill itself (instructions only). The same repo contains `.zip` bundles and other skills (`deploy-to-vercel`, `vercel-cli-with-tokens`) that we must not pull in.
- **Useful for us:** a concrete, checkable rule list covering accessibility, focus states, forms, animation (`prefers-reduced-motion`, no `transition: all`, interruptible), typography (curly quotes, `…`, non-breaking spaces, `tabular-nums`), content overflow, images (explicit dimensions), dark mode (`color-scheme`, `theme-color`), touch (`touch-action`, safe areas), i18n, hydration safety, and anti-patterns.
- **Recommendation:** **adopt** as the shared UI review checklist for P02 and P04. Reference it by its pinned upstream commit and checksum. P03/P04 decide whether to vendor the file; if vendored, keep its licence notice and digest.

## 5. `vercel-labs/agent-browser`

- **Contents:** a Rust CLI for agent-driven browser automation, plus a stub `SKILL.md` that defers to `agent-browser skills get core` (that is, instructions are served by the installed binary and can't be reviewed statically). Additional skill data for Slack, Electron and AWS AgentCore automation.
- **Executable parts and risks:** `package.json` has a `postinstall` (`scripts/postinstall.js`) that downloads a platform binary from GitHub Releases using `https.get` and `execSync`. The documented install is `npm install -g` (a global install; our rules forbid those) followed by a Chrome for Testing download. Its scope (logged-in sites, Slack, desktop apps) is far wider than we need.
- **Recommendation:** **reject for now.** P03's Playwright and axe stack covers rendered verification. Revisit only through P03/P04 with a pinned project-scoped version.

## Apple Human Interface Guidelines: principles worth adopting

We take the principles, never Apple's look, glyphs, SF typefaces or layouts.

1. **Clarity:** text legible at every size, purposeful iconography, adornment kept to a minimum.
2. **Deference:** the interface steps back so the content (work, writing, tools) leads.
3. **Depth through hierarchy, not effects:** hierarchy comes from scale, position and weight, not shadows and blur.
4. **Consistency:** a control looks and behaves the same everywhere.
5. **Feedback:** every action gets an immediate, proportionate response.
6. **Respect the reader's settings:** text scaling (`rem`-based type, layout survives 200% zoom), `prefers-reduced-motion`, `prefers-color-scheme`, `prefers-contrast`.
7. **Comfortable targets:** at least 44×44 CSS px for touch targets (stricter than WCAG 2.2's 24px minimum).
8. **Typography with optical care:** tighter tracking at display sizes and looser at small sizes, generous leading for body text.

## The project design language (synthesis)

One coherent set of rules drawn from the sources above. Where sources disagree, the resolution is stated. This is the shared layer every concept brief inherits; the briefs add their own expressive layer on top.

### Principles
1. **Subject first.** Every expressive choice must come from Callum Grey's world (engineering, making, careful security thinking), not from the category of "personal site".
2. **One bold thing per page.** Each page has exactly one memorable element (the concept's signature motif). Everything else is disciplined and quiet.
3. **Hierarchy through type and space.** Scale, weight, position and whitespace do the work. No shadows for hierarchy, no glass, no glow, no gradient text.
4. **Structure must mean something.** Rules, numbers, labels and borders appear only when they encode information. Sequential numbering only for real sequences, such as experience chronology. No eyebrow labels above headings. No middle-dot meta strings as decoration. No `→` appended by habit.
5. **Monospace is for data.** Use it only for code, measurements, hashes, inputs and outputs of tools. Never as a "technical" costume for labels.
6. **Honest content.** Placeholders are visibly placeholders. No invented metrics, logos, testimonials or outcomes.

### Motion
- Decide by frequency. Navigation, links and frequently used controls get instant state changes (≤120 ms colour/opacity, or none). Each page gets at most **one authored moment** (the concept's signature motion), shown once per visit.
- Animate `transform` and `opacity` by default. `clip-path` and `stroke-dashoffset` are allowed for the single authored moment if it holds 60 fps on a mid-range phone. *Resolves impeccable's "reach past transform/opacity" against Vercel's "transform/opacity only": we allow the exception once per page and still ban blur and backdrop-filter, because blur is glass.*
- Ease-out curves, never `ease-in` for entrances, never `transition: all`. Nothing scales from 0 (start ≥ 0.96).
- No scroll-triggered fade-up on every section. No parallax.
- Interruptible: any motion yields instantly to user input.
- `prefers-reduced-motion: reduce`: the authored moment is replaced by its final state. Allow at most a 120 ms opacity cross-fade, never movement.
- No springs or gesture physics. This site has no gesture-driven UI. *Resolves Emil's apple-design spring advice, which doesn't apply to a content site.*

### Typography
- One or two open-licence families (SIL OFL), self-hosted, subset, `font-display: swap`, with size-adjusted fallbacks to avoid layout shift.
- Body measure 60–75ch. Display tracking no tighter than −0.04em. Sentence case everywhere; no all-caps labels.
- Curly quotes, real ellipsis `…`, non-breaking spaces in units, `tabular-nums` for dates and figures.
- Type in `rem`; the layout survives 200% text zoom.

### Colour and theme
- Light or dark is chosen from the reader's situation (who reads, where, in what light), not by "tech = dark". Every concept supports both via `prefers-color-scheme` and a manual toggle that persists, with `color-scheme` and `theme-color` set.
- Text ≥ 4.5:1 and large text or UI ≥ 3:1 (WCAG 2.2 AA). Secondary text is never a low-contrast grey on colour.
- A neutral scale plus at most one accent. The accent marks interaction and the signature motif only.
- Theme the browser surfaces: selection, caret, focus ring, scrollbar and link underline offset.

### Shape and surfaces
- No card grids as page structure, no nested cards, no pill badges, no side-stripe borders, no hard offset shadows, no decorative background grids or stripes.
- Radii: 0–4px for controls; containers are generally unboxed (space and rules separate content). *Resolves impeccable's 12–16px card radii against our "no over-rounding" rule: ours wins.*

### Interaction and accessibility (from Vercel's guidelines and HIG)
- Semantic HTML first; a skip link; hierarchical headings; visible `:focus-visible` rings themed from the palette; keyboard complete.
- Touch targets ≥ 44×44px. `touch-action: manipulation`; safe-area insets.
- Links are `<a>`, actions are `<button>`. Never block paste. Labelled inputs with correct `type`, `autocomplete` and `inputmode`.
- Images have explicit dimensions and meaningful `alt` (or empty `alt` if decorative).
- Feedback on press (`:active`) within one frame.

### Review checklist
P02 self-checks and P04 reviews against: this section, the Vercel Web Interface Guidelines snapshot (`434b7f9…`, SHA-256 `d246b026…`), and axe. Screenshots at 360, 768 and 1280+ in both themes and with reduced motion.
