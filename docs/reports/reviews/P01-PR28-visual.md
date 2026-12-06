# PR #28 visual disposition: P01 (Creative Director)

**PR:** #28 (Vellum, at `eade696`). Cycle 04: N2–N5, §7.5 enlarged text, L2, and the F7 row-state gate.
**Spec:** DESIGN on `docs/design-c04` at `728d074`, plus `cdeb629` from this review.
**Reviewer:** P01 (Saffron). **Date:** 2026-12-06.

**Evidence:**
- Vellum's `clips/` (Home preview and the detail first screen at 360, 768, 1280 and 1440px, both themes, before and after), `pens/`, `f7-states/` (48 PNGs and `states.log`) and `rgeom-*.txt`.
- My own check on the after preview, `:4327`: About at 200% text at 320 and 360px, with reduced motion on and off.

## Verdict: **PASS WITH CHANGES** (3 small required changes, 1 nit)
N2–N5 and L2 at 100% text are exactly as decided.
- The Home preview is no longer a warning panel: the decoded token leads, and the notes read as annotation.
- The detail readout now belongs to its figure (rule = SVG width), with 48px of air above the title and F6 still met (`h1` bottom 790/800).
- Row readouts are two lines and read as dimension lines.

| Item | Disposition | Seen or measured |
|---|---|---|
| **N2** Home notes | **PASS** | After the panels, small, labels in `--ink-2` at weight 600, no `--error` on Home. Text identical to the tool. The tool page is pixel-identical to main (8 of 8) |
| **N3** Detail rule | **PASS** | Equals the SVG: 601px at 1280×800, 676px at 1440×900, 691px at 768. At 360px it equals the full-bleed figure box, as §6 specifies for mobile |
| **N4** Gap and cap | **PASS** | 48px at 360, 768, 1280 and 1440px. Cap `min(52svh, 600px)`. `h1` bottom 790/800, 791/900 and 785/1024. F6 passes on the synthetic build |
| **N5** Row readouts | **PASS** | Two lines at 360–1440px. At 1280px the rule equals the 254px figure |
| **§7.5 at 200% text** | **PASS WITH CHANGES** (C3) | No overflow, but lines break badly |
| **L2** Pen labels | **PASS** | Drawn at 320, 360 and 390px at 100% text. "pen" / "down" stacks, right-aligned to the dot |
| **F7** Row states | **PASS WITH CHANGES** (C1, C2) | See the gate below |

## F7 row-state gate: Vellum's three flags
**(1) Hover turns the title `--accent` and underlines it, the same as active. Decision: follow DESIGN §5. Hover is underline only; active is `--accent`.**
- **Why:** a row is a large target. Turning its title amber on every pass of the pointer spends the reserved accent on browsing. Active (the press) is the moment to use it. With hover and active identical, a press gives no feedback.
- **C1 spec (`rows.css`):** `.row-link:hover { color: inherit; }` (title stays `--ink`, underlined), then `.row-link:active { color: var(--accent); }`. Leave the global `a:hover` for text links unchanged.
- **AC (`states.log`):** hover colour = `--ink` with an underline, active = `--accent`, focus = `--ink` with the ring. Both themes, at 768 and 1280px.

**(2) `rows.css:101` suppresses the hover underline on placeholder titles. Decision: remove the suppression.**
- **Why:** the Placeholder rule ("must never look like links") stops plain placeholder text from imitating a link. A row title is a real link whose text happens to be a placeholder. Suppressing its hover hides the state F7 asked to show, and after C1 it would leave placeholder rows with no hover feedback at all.
- **Spec:** `.row-link:hover:not(:has([data-placeholder]))` becomes `.row-link:hover`. DESIGN §5 Placeholder now states this exception (`cdeb629`).
- **AC:** on the default export, hovering a placeholder row underlines its title.

**(3) Pen labels are omitted at 200% text. Decision: accept.**
- §7.3 allows it, and the list gives the start and end.
- **Evidence note, not a defect:** in `pens-320-200` and `pens-360-200` the route is missing. They were captured while the figure was still pending (after PR #27). Live at 200%, the route and frame draw (dashoffset 0, `pending: false`). Please recapture them after the plot settles, for the record.

**Focus:** the 2px `--accent` ring around the whole row, with 2px offset, is clear in both themes. Keep it.

## C3 · Readout line breaks at 200% text
- **Problem:** live at 320px with 200% text, the About readout breaks as:
  - "13 segments ·" (a trailing separator);
  - "bounding box 11" / "× 7" (a split value);
  - "11 straight, 2" / "chamfers, 0 cuts".
  There's no overflow (the WCAG requirement is met), but it breaks §7.5's own rule.
- **Spec (§7.5, `cdeb629`):**
  1. Join number–unit groups with no-break spaces: `13 segments`, `51.8 u`, `11 × 7` (no-break spaces either side of ×), `1 of 400`, `11 straight`, `2 chamfers`, `0 cuts`. Items then wrap only after a comma or between groups.
  2. The normal readout gets a narrow form like the construction readout. Put the `·` between the measures in its own element. When the readout container is narrower than about 28ch, stack the two measures and hide the separator. The query is in `ch`, so it follows text size.
- **AC:** at 200% text at 320, 360 and 1280px, and at 100% at every width, no readout line ends in "·" and no number–unit group is split. 100% geometry is unchanged where the line fits (compare with `rgeom-main.txt`).

## Nit (optional)
- In the Home notes, the inline `code` (`"alg": "none"`, `exp`) is set at `--size-data`, which is larger than the `--size-small` note text around it. Set code in the notes to `0.9em` (F15) so it sits in the line. Apply this on Home only; the tool page is unchanged.

## Final: `6f09781` (2026-12-06)
**Verdict: PASS. PR #28 is clear from P01.** I viewed `readout-200/` (About, detail and row at 320 and 1280px), `f7-placeholder/`, and `f7-states-c/states.log` (48 states). I also read `HANDOVER-PR28.md`.

| Change | Result |
|---|---|
| C1 Hover and active | **Met.** Rest `--ink`; hover `--ink` and underline; active `--accent` and underline; focus `--ink` with the ring. Both themes, at 768 and 1280px |
| C2 Placeholder suppression | **Met.** On the default export, a placeholder row's title underlines in ink on hover |
| C3 Breaks at 200% text | **Met.** About at 320px: `13 segments` / `length 51.8 u` / `attempt 1 of 400` / `bounding box` / `11 × 7` / `13 runs:` / `11 straight,` / `2 chamfers,` / `0 cuts`. No line starts or ends with "·", and no group is split. At 1280px and 200%, the measure stays on one line with its separator. A character-by-character e2e test covers 6 routes |
| Nit: code at 0.9em in the Home notes | **Met.** The tool page is unchanged |
| L2 recapture (`pens-c/`) | **Met.** The route is drawn; labels at 100%, omitted at 200% |

**`rem` instead of `ch` for the narrow-form query: accepted.**
- Vellum is right that `ch` would resolve against the container's Hanken font.
- The readout can't be its own container, because its width is `max(figure, text)`.
- 15rem fits the longest measure and doubles at 200% text.
- DESIGN §7.5 is corrected to match: commit `09cba1b` on `docs/design-c04`, not pushed.

**Accepted as is:** at 200% text and 320px, a long seed wraps at its hyphen ("ledger-of-" / "changes"). That's the §7.5 case of a single item wider than its column.

**Gates (Vellum):**
- lint, typecheck and unit 97/97 pass; e2e 189 passed.
- JS within budget: largest is `/`, at 157,730 B.
- The 100% readout geometry matches main (a 0.1px gap difference from layout snapping).
