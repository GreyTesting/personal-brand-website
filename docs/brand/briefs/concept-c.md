# Prototype brief: Concept C, "Grey Scale" (Personal Signature)

Owner: P01. Audience: the P02 implementer of this prototype. This brief stands alone. It is built on the platform P03 provides (Next.js App Router, TypeScript, Tailwind) and uses the shared content in `docs/brand/content-fixture.md`, word for word.

## 1. The idea in one sentence
**The whole site is built from the CG monogram's own construction (a small set of geometric tiles) on a surface that is literally grey, so the identity is the name made visible.**

The memorable thing is the **tile system**. The monogram is assembled from four tile shapes: a square, a quarter-disc (in four rotations), a half-tile and an empty cell. The same tiles, at the same module, mark sections, encode content types and sign off every page. Nothing decorative is introduced that isn't part of the mark. "Grey" is not a theme choice here; it is the brand: both themes sit on real mid-range greys, not white or black.

## 2. Light and dark
- **Equal partners.** Neither is the "real" one. The default follows `prefers-color-scheme`; a footer toggle ("Light", "Dark", "System") persists the choice. Set the class before paint so the wrong theme never flashes.
- Light is a **light grey** surface (`#E4E4E2`), not white; dark is a **charcoal grey** (`#262728`), not black. Both are deliberate and readable, and both are calibrated around the surname.
- Set `color-scheme` and `<meta name="theme-color">` for both.

## 3. Typography
| Role | Family | Source | Licence |
|---|---|---|---|
| Everything, using the width axis for expression | **Archivo** (variable: `wdth` 62–125, `wght` 100–900, roman and italic) | Omnibus-Type, `github.com/Omnibus-Type/Archivo` / Google Fonts | SIL OFL 1.1 |

One family. Contrast comes from **width**: headings are set expanded, body at normal width, data condensed. That mirrors the monogram, which is about construction and proportion. Verify the `OFL.txt` in the package and record the version in `/colophon`. Self-host, subset Latin, `font-display: swap`, metric-adjusted fallback (Arial).

| Token | Size | Line height | Settings |
|---|---|---|---|
| `display` | 2.5 → 5rem | 0.98 | wdth 125, wght 700, tracking −0.03em |
| `h1` | 2 → 3.25rem | 1.04 | wdth 118, wght 700, −0.02em |
| `h2` | 1.375 → 1.875rem | 1.12 | wdth 112, wght 650 |
| `h3` | 1.1875rem | 1.25 | wdth 106, wght 600 |
| `body` | 1.0625 → 1.1875rem | 1.6 | wdth 100, wght 400 |
| `small` | 0.875rem | 1.45 | wdth 100, wght 450 |
| `data` | 0.875rem | 1.4 | wdth 75, wght 500, `tabular-nums` (dates, years, tool output headers). Tool input and output themselves may use a system monospace stack. |

Measure 60–70ch. Sentence case. No all-caps labels. Display headings never exceed two lines at desktop width; test the long fixture title.

## 4. Colour tokens (contrast checked, WCAG 2.2 AA)
Ratios were computed with the WCAG relative-luminance formula against the page background.

**Light**
| Token | Hex | Use | Contrast vs `bg` |
|---|---|---|---|
| `bg` | `#E4E4E2` | Light grey surface | — |
| `ink` | `#141516` | Text, tiles, the seal | 14.36:1 |
| `ink-2` | `#46484B` | Secondary text | 7.21:1 |
| `grey-mid` | `#76787B` | Secondary tiles; UI borders; large text only | 3.48:1 (UI and large text only) |
| `accent` | `#2B38B8` | Ultramarine: links, focus ring, current nav, the *one* accent tile per page | 6.99:1 |
| `rule` | `#8A8C8F` | Hairlines, decorative only (input borders use `grey-mid`) | 2.65:1 (decorative) |

White on `accent` (for a filled control, if ever needed) = 8.90:1.

**Dark**
| Token | Hex | Contrast vs `bg` |
|---|---|---|
| `bg` | `#262728` | — |
| `ink` | `#F2F2F0` | 13.35:1 |
| `ink-2` | `#B9BBBE` | 7.78:1 |
| `grey-mid` | `#8C8E91` | 4.56:1 |
| `accent` | `#9DA8FF` | 6.75:1 (`#141516` on it = 8.25:1) |
| `rule` | `#6F7174` | 3.06:1 |

Selection: `accent` at 22% behind `ink`. Focus ring: 2px solid `accent` with 2px offset; square corners, like the tiles.

## 5. Grid and layout grammar
- **Module = the tile.** One tile is 48px at desktop, 40px at tablet and 32px at mobile (CSS variable `--tile`). Spacing, column widths, figure sizes and section gaps are multiples of `--tile` (or `--tile / 2` for tight groups). The layout is visibly on the same module as the mark.
- **Desktop (≥ 1024px):** max width 24 tiles (1152px). Asymmetric two-zone layout: a **marker zone** of 3 tiles on the left holds the section's tile marker and its `data`-style metadata; the **content zone** is 16 tiles starting at tile 5. Right side stays open.
- **Tablet:** marker zone collapses to 2 tiles; content 12 tiles.
- **Mobile:** marker zone becomes an inline row above the content (tile marker + metadata on one line).
- Separation by space (2–4 tiles between sections). No cards, no boxes. Radii are either 0 or exactly a quarter-disc of one tile (never small soft roundings).

## 6. Signature motif: the tile system
- **Tile set:** square, quarter-disc (4 rotations), half-tile, empty. Drawn as inline SVG at `--tile` size, `fill: ink` (or `grey-mid` for secondary use). See `docs/brand/monogram/c1-tiles.svg` for the construction.
- **Type markers (meaningful, not decorative):** each content type has one tile shape, used consistently in the marker zone of list rows:
  - Project: square.
  - Tool: quarter-disc (top-left rotation).
  - Writing: half-tile (lower half).
  - Experience entry: empty tile outlined with 1.5px `grey-mid` (a position in time).
  
  A legend on each index page explains it in one line ("Square: project. Quarter-disc: tool. Half: writing."). Markers are `aria-hidden`; the type is also given in text.
- **Accent tile:** exactly one tile per page in `accent`. It marks the current page's own section in the footer composition (see section 8).
- **Hero construction (Home only):** a large C1-style CG built from tiles at 2 × `--tile` per tile (letters 4 × 6 tiles each), placed in the content zone right of the name. It is the logo shown as its own blueprint: tiles in `ink` except the G's half-tile bar in `accent`.
- **Sign-off:** every page ends with the C3 signature flourish at 48px above the footer.

## 7. Motion
- **One authored moment (Home, first visit per session):** the hero construction assembles. Each tile appears in its final place with opacity 0 → 1 and scale 0.96 → 1, 220ms ease-out (`cubic-bezier(0.2, 0.8, 0.2, 1)`), in reading order (C, then G, top to bottom), with a 35ms stagger, about 700ms in total. The accent bar lands last.
- Elsewhere: link and state colour changes 100ms; tile markers do not animate; no page transitions.
- **Reduced motion:** the construction renders complete. No stagger, no scale.
- Never: tiles that rotate, float, follow the cursor, shuffle or loop.

## 8. Homepage section plan
1. **Header:** C2 seal (28px) left as the home link; nav right in `small` at wdth 106, weight 550; current page in `accent`.
2. **Opening:** content zone: `display` "Callum Grey" (two lines at most), `roleLine` in `h2`, `intro` in `body`. To its right, the hero tile construction (authored moment). On tablet and mobile the construction moves *above* the name, at 6 tiles wide.
3. **Selected projects:** `h2` "Selected projects". Rows: square marker plus the year (`data`) in the marker zone; title (`h3`) and summary in the content zone; role and type as one line in `ink-2`. Whole row is a link.
4. **Tools:** `h2` "Tools". Quarter-disc marker; Token inspector title, purpose and privacy line. Link: "Open the token inspector".
5. **Writing:** `h2` "Writing". Half-tile markers; date (`data`), title, dek.
6. **Experience preview:** the three fixture entries as a compact sequence: outlined-tile markers, years in `data`, title and organisation. Link: "Full experience".
7. **Contact:** the fixture contact line at `h2` size, the email placeholder.
8. **Sign-off and footer:** C3 flourish at 48px; then a footer row built on the module: nav, Security, Colophon, profile placeholders, theme toggle, ©. The only `accent` tile on the page sits beside the current section's footer link.

## 9. Secondary page: Project detail (`/projects/ledger-of-changes`)
- Marker zone: large square marker (2 tiles), with Year, Role and Type stacked beneath it in `data` and `small` styles.
- Content zone: `h1` title (expanded), summary in `body` at 1.2×, then a **spec line** of Stack and Links as plain text.
- Body sections (Context, Constraints, Approach, Outcome; omit empty; never invent) each with a half-size square marker in the marker zone aligned to the `h2` baseline.
- Figures and media snap to tile multiples (widths 8, 12 or 16 tiles), aspect 3:2, with captions in `small`.
- End: "Next project" row; C3 sign-off; footer.

Also build the **Projects index** (with the marker legend), the **Experience page** (the four-marker system in use, entries in reverse order) and the **Token inspector** (empty, valid, invalid; privacy line visible). Other routes may be stubs.

## 10. Mobile approach (360–767px)
- `--tile` = 32px. The marker zone becomes an inline row above each item.
- Header: seal left, "Menu" text button right; a full-screen menu laid out on the tile module (focus trapped, `Esc` closes, focus returns).
- Hero construction above the name at 6 tiles wide (192px); still the authored moment.
- Touch targets ≥ 44×44px (a tile marker is never a target on its own; the whole row is).
- 200% text zoom at 360px: no horizontal scroll; the display name may wrap to three lines at this zoom only.

## 11. Monogram
- **Primary mark and favicon:** `docs/brand/monogram/c2-seal.svg` (strongest at 16px of all explorations). Header at 28px; favicon at 16 and 32px; also the Open Graph image base.
- **Construction system:** `c1-tiles.svg` defines the tile set and the hero construction. It is not used as a standalone logo at small sizes.
- **Sign-off:** `c3-signature-flourish.svg` at ≥ 48px only.

## 12. Don'ts (specific to this concept)
- No white or near-black backgrounds. The surfaces are the specified greys.
- No tile used as decoration without meaning. Markers map to content types; the hero is the mark itself.
- No bento: tiles are small glyphs on a module, never containers for content. No cards or boxed sections.
- No more than one accent tile per page; the accent is never used as a large fill.
- No pill shapes, soft 8–16px radii or shadows. Corners are square or one full quarter-disc.
- No second typeface for display; width carries the contrast.
- No security imagery and no tech clichés. The identity is personal, not "cyber".
- No section numbering; the markers carry the type information.

## 13. Acceptance criteria
1. Uses the content fixture exactly; placeholders visible; nothing invented.
2. Home, Projects index, Project detail (`ledger-of-changes`), Experience and a working Token inspector (empty, valid, invalid) are implemented; other routes are stubs.
3. Every spacing and size in the implemented pages resolves to a multiple of `--tile` or `--tile / 2` (spot-check computed styles).
4. Type markers are consistent across Home and the index pages, and the legend is present on index pages.
5. Exactly one `accent` tile per page.
6. Both themes implemented with the token values above; contrast spot-checked on the rendered page.
7. One authored motion (Home construction); reduced motion shows it complete and static.
8. Keyboard complete with visible focus, skip link and menu focus management; axe reports no serious or critical issues.
9. CLS < 0.05 on Home; the hero construction reserves its space.
10. Screenshots at 360, 768 and 1280px in light and dark, plus a reduced-motion capture, delivered for P01 critique.
