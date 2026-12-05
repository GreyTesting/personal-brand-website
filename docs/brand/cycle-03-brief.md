# Cycle 03 brief: refinement and individuality (P01)

**Owner:** P01 (Saffron), design owner. **Date:** 2026-12-05.
**Status:** normative together with `docs/DESIGN.md`, which is amended in the same PR. Where they differ, DESIGN.md wins (D-022).

**Sources:**
- `docs/reports/PBW-RPT-004.md` §8
- `docs/reports/cycle-02-5/creative-critique.md` (findings Fn)
- `docs/reports/cycle-02-5/p01-disposition.md`

**Implementers:** Vellum (visual items and the F7 fixture), Lathe (F2 and F3 behaviour fixes, and the F11b prototype on an isolated branch), Ember (Token inspector).

**Verification:** every visual item follows the Cycle 03 method in `c03-common.md`:
- capture before and after at 360, 768, 1280 and 1440px in both themes;
- look at the rendered result;
- P01 gives a visual disposition;
- all checks run on the final commit.

The pixel numbers below assume the shipped tokens (`--page-max` 1280, `--margin` `clamp(20px, 5vw, 80px)`, gutter 16px). Tests read measured geometry, not these numbers.

**Rejected, and still rejected:**
- F5b: section rules ending at figure edges.
- F5d: rethinking the Home order.
- The fact sheet beside the figure (D-028).
- A "Replot" control.
- Seeds from personal places or years.

## 1. Central objective: individuality
Kestrel's verdict is right: **the figure is only bold where it is large.** Cycle 03 spends boldness in the same one place, the plotted figure and its readout. It adds no new kinds of element.

The test is this: if you swap every figure for a stock image, the page should collapse, not survive.

### Where Plotted gets bolder within its rules (in scope)
| # | Move | Why it's distinctive | Spec |
|---|---|---|---|
| B-1 | **Row figures at real size** on every desktop list | Every list becomes recognisably Plotted at a glance: no more stamps beside text | F1 (§2.1) |
| B-2 | **Type sits on the lattice** in the Home opening. The name's baseline lies on a lattice row of the hero figure | The page reads as drawn on one sheet. The type joins the drawing instead of sitting beside it | F5a (§2.6) |
| B-3 | **The readout measures what it annotates.** Rules end where the data ends | Information-bearing rules (§2.3 of DESIGN) become exact, like a drawing's dimension line | F10 (§2.4) |
| B-4 | **About illustrates its own method.** The owner's figure sits beside the text that explains how it was made | The only page where the drawing and its explanation meet: proof of engineering, not decoration | F11a (§2.5) |
| B-5 | **The Experience rail steps only between entries.** It becomes a plotted sequence, not a pointer | Structure that carries meaning, drawn in the same grammar | F8 (§2.3) |

### Bolder later (owner decisions; not in Cycle 03 scope)
- **F11b construction view** on About: `docs/brand/f11b-construction.md`. A prototype on an isolated branch, never merged without owner selection.
- **Per-project OG images** from each project's own figure (backlog #13; Lathe).

## 2. Visual items (Vellum unless noted)
Each item: the change, then a testable acceptance criterion (AC).

### 2.1 F1 · Row figures at real size (High)
**Change** (DESIGN §6 Home, Projects and Tools; §7.1 Row):
- **≥ 1024px:** row copy stays in cols 1–8. The row figure sits in cols 10–16, **176px high** at its canonical 13:9 aspect (about 254px wide), left-aligned to col 10. Its top aligns to the row title's cap height.
- **768–1023px:** the figure sits **beside** the copy, not under it. Copy in cols 1–5, figure in cols 6–8, **128px high**, left-aligned.
- **< 768px:** unchanged. Full content width, above the title.
- The figure scales; it is never re-plotted (D-024).

**AC:**
- At 1024, 1280 and 1440px, every row figure on `/`, `/projects/`, `/tools/` and "Next project" has a rendered height of 176 ± 1px.
- At 768px it is 128 ± 1px tall, and its top is within 8px of the row title's top. It is not below the summary.
- The `d` attribute is identical at 360px and 1440px for the same slug.
- No horizontal overflow at any width.

### 2.2 F6 · Project detail: breadcrumb above, title in the first screen (High)
**Change** (DESIGN §5 Breadcrumb, §6 Project detail, §7.3):
- The breadcrumb moves **above** the figure.
- The desktop and tablet detail cap becomes `min(56svh, 600px)`, still left-aligned to col 1 at canonical aspect.
- Mobile stays full-bleed.

**AC:**
- On every `/projects/{slug}/`, the breadcrumb `nav` precedes the figure in DOM and visual order.
- The `h1` bounding box lies **entirely within the first viewport** at 1280×800, 1440×900 and 768×1024.
- At 360×800 the `h1` top is within the first 1.25 viewports.
- The fact sheet stays baseline-aligned to the title at ≥ 1024px, within ±2px (D-028).

### 2.3 F8 · The Experience rail steps between entries (Medium)
**Change** (DESIGN §7.4): each chamfered step's vertical centre lies on the separator rule **between** two entries, not beside an entry's content. Dots stay on the title baselines.

**AC:** at 360, 768 and 1280px, each step's vertical midpoint is within ±2px of the y of the separator rule between those entries. No step overlaps the vertical extent of any entry's text block.

### 2.4 F10 · The readout rule measures its figure (Medium)
**Change** (DESIGN §7.5):
- The readout rule's width = `max(figure width, readout text width)`, starting at the figure's left edge.
- The readout breaks onto two lines **only below 480px viewport width**.

**AC:**
- For row, end, 404 and About figures, `|rule width − max(figure width, readout width)| ≤ 1px` at 768, 1280 and 1440px.
- Every readout is one line when its column fits it; otherwise it uses the two-line form (seed / n segments · length). Amended by P01's PR #15 disposition (Q1).
- At 360px no line has a lone item.

### 2.5 F11a · About figure beside the method text (Medium)
**Change** (DESIGN §6 About):
- **≥ 1024px:** the `callum-grey` figure sits in cols 10–16, its top aligned to the top of the "How the figures are made" `h2`. The right column is empty above it; that is deliberate.
- **< 1024px:** the figure follows that `h2` and comes before its text. It is full-bleed below 768px.
- It is still the canonical hero figure, with the same `d` as Home.

**AC:**
- At 1280 and 1440px, the figure's top is within ±4px of the top of the "How the figures are made" `h2`.
- At 768 and 360px, the figure's DOM position is immediately after that `h2`.
- The `d` is identical to Home's hero.

### 2.6 F5a and F5c · Type on the lattice; a quieter contact close (Medium)
**F5a change** (DESIGN §6 Home):
- At ≥ 1024px, the Home `h1` (name) baseline lies on a lattice row of the hero figure. Use the row nearest the name's natural position, and achieve it by offsetting the figure vertically, never by changing type size.
- Below 1024px there is no constraint, because the figure stacks.

**F5a AC:** at 1024, 1280 and 1440px, `|h1 first-line baseline − y of the nearest hero lattice row| ≤ 2px`. Compute the baseline from the font ascent, or from a zero-height inline marker.

**F5c change** (DESIGN §5 Contact block):
- The contact sentence remains the block's `h2`, but is set at `--size-lede`, weight 500, `--ink`, max 34ch.
- The email and "Contact details" follow as now.
- No change to the copy.

**F5c AC:** the computed font size of the contact `h2` equals `--size-lede` at 360 and 1280px. It is still an `h2`, and it is not a link.

### 2.7 F9 · Tools index: one claim, true rows (Medium)
**Change** (DESIGN §6 Tools index, §9):
- "Runs entirely in your browser. Nothing is sent or stored." appears **once**, in the Tools index intro. It stays on each tool page above the input (D-010).
- Rows list **built tools only**. The "[PLACEHOLDER: Text hasher]" row goes until it ships.

**AC:** `/tools/` contains that sentence exactly once. Every row links to a tool page that exists, and the row count equals the number of tools in the manifest.

### 2.8 Polish (F12–F18, "Next article")
| ID | Change | AC |
|---|---|---|
| F12 | Mobile menu: "Close" in `--ink`, not `--accent`. Below the nav, after a 1px `--rule`: Security, Colophon (at `--size-body`), then the theme control. Still instant; `overscroll-behavior: contain` (LA-L2, Lathe) | Close has a computed colour of `--ink`. The menu contains the Security and Colophon links and the theme radios, each ≥ 44px. Zero animations |
| F13 | One-line intros after the `h1` on `/projects/` ("[PLACEHOLDER: One line on what these projects have in common.]") and `/writing/` ("[PLACEHOLDER: One line on what I write about.]") | Each page has one intro paragraph directly after its `h1` |
| F14 | Type values display as labels: `software` → Software, `system` → System, `research` → Research (data stays lowercase) | No lowercase type value is rendered in the fact sheet or row meta |
| F15 | Inline `code` in prose at `0.9em`. `--size-data` stays for readouts, code blocks and tool output | In Colophon and article prose, inline `code` computed size = 0.9 × body |
| F16 | End-of-page links read "Next: Experience" (About) and "Next: Projects" (Experience). No arrows | Link text matches exactly |
| F17 | Home `contain-intrinsic-block-size` matches the real section heights, or Home drops `content-visibility` (Keel/Lathe; no visual change) | No scrollbar jump on first scroll at 360px; CLS 0 |
| F18 | Hover and colour transitions use `ease` at `--dur-state` | No `ease-out` on colour transitions in `global.css` |
| Next article | `margin-block-start: var(--space-7)` above "Next article" | Gap between the end-figure readout and the "Next article" heading is 48 ± 2px at 1280px |

### 2.9 F7 · Real-length preview fixture (Vellum; P01 gate)
**Change:**
- A synthetic fixture with realistic lengths:
  - titles of 30–70 characters;
  - summaries of 140–200 characters;
  - two fact-sheet links;
  - one real-looking external link.
- **Every string is labelled synthetic** (for example "Synthetic: example project title for layout testing").
- It is used **only** by a dev-only route or a Playwright fixture. It is **never built into the export**, never in the sitemap, and `noindex`.
- With it, P01 reviews row hover, active and focus states, title wrapping and the fact-sheet links before Gate B.

**AC:**
- The production export contains no synthetic string; a grep test fails on "Synthetic:" in `out/`.
- Screenshots of the states exist for the P01 gate.

## 3. F4 · Token inspector warnings: wording (Ember implements; the owner confirms before publication)
The tool must stay exact and calm. It describes what the token **declares**. It never says whether a token is valid, authentic or accepted, because decoding cannot know that. These strings are final unless the owner changes them.

Typography: curly quotes and apostrophes; claim names and values in `code`.

### 3.1 Standing lines (above the input, every visit)
Replace the current second line with these two. The first line is unchanged.
1. "Runs entirely in your browser. Nothing is sent or stored." *(unchanged, D-010)*
2. "Decoding is not verification. This tool reads what a token says; it doesn’t check the signature or tell you whether any system would accept it."
3. "Don’t paste production tokens or other credentials, even here. Use a test token or the sample."

### 3.2 Notes in the result
- **Placement:** when a token decodes, show a short list titled "Notes" above "Header". It sits in the same polite live region as the result.
- **Format:** each note is one `li` with a leading label word at weight 600, then the text.
- **Order:** Unsecured, Expired, No expiry, Expiry unreadable.
- **When none apply:** show no "Notes" list at all. Never show a reassuring "looks fine".

| Condition (exact) | Label (colour) | Text |
|---|---|---|
| Header `alg` is the string `none` (case-insensitive) | **Unsecured.** (`--error`) | "The header declares `"alg": "none"`: no signature protects this token, so anyone who handles it can change its contents without detection." |
| `exp` is a number and `exp × 1000` < the device’s current time | **Expired.** (`--error`) | "Its `exp` claim is {exp as `YYYY-MM-DD HH:MM:SS UTC`}, {relative} ago by this device’s clock." |
| No `exp` claim in the payload | **No expiry.** (`--ink-2`) | "The token declares no `exp` claim. That alone doesn’t make it invalid; the system that issued it decides how long it lasts." |
| `exp` present but not a finite number | **Expiry unreadable.** (`--ink-2`) | "The `exp` claim isn’t a number of seconds, so its expiry can’t be read." |

**`{relative}` rule** (largest whole unit, rounded down, singular or plural as needed):
- under 1 minute: "less than a minute";
- then minutes, hours and days, up to 59 days;
- then months (30.44 days), up to 23 months;
- then years.

Examples: "3 years", "1 day", "45 minutes".

- **Time format:** the same UTC format as the existing "Expires" row, without milliseconds.
- **Clock:** time comes from the device clock at the moment of decoding. It isn't updated live.

**The sample token** (`alg: none`, `exp` in 2023) must therefore show **Unsecured** and **Expired**. That's intended: the sample now teaches. Keep the sample as it is.

**Never say:** "invalid", "insecure token", "safe", "verified", "valid", "trusted", "hacked", "attack". Use no exclamation marks and no icons.

### 3.3 ACs (Ember)
- **Unit tests** for each condition, including:
  - `alg` values `"none"`, `"None"` and `"HS256"`;
  - `exp` in the past, in the future, absent, `"abc"` and `1e400`;
  - the relative-time boundaries at 59 s, 60 s, 59 days, 60 days, 23 months and 24 months.
- **e2e:** the sample token shows exactly the two notes, Unsecured then Expired. A token with a future `exp` and `alg: HS256` shows no "Notes" list.
- The copy matches this section character for character, with curly apostrophes.
- axe reports 0 violations. Label colours meet AA on `--surface` in both themes.

## 4. Order of work and done
1. Vellum: §2.1 F1, §2.2 F6, then §2.3–2.6, then §2.7–2.8, then §2.9.
2. Lathe: F2 and F3 (backlog #1–2), and the F11b prototype (`f11b-construction.md`).
3. Ember: §3.

**Done when:**
- every AC passes on the final commit;
- the gates in `c03-common.md` hold;
- P01 has given a visual PASS on renders at 360, 768, 1280 and 1440px in both themes.
