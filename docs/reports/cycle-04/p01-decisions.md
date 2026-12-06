# Cycle 04 · P01 decisions for Vellum (N2–N5, L2)

**Prepared by:** P01 (Saffron), 2026-12-05.
**Spec:** DESIGN amendments on `docs/design-c04`, commit `728d074`, from origin/main.
**Wording:** none changed. The owner-confirmed token wording (D-035) is untouched, so nothing needs the owner.

**Measured on main (`:4300`, read only):**
- `/projects/paper-trail/` at 1280×800: the detail SVG is 647×448, the readout rule 1,152px, and the gap from the readout to the `h1` 16px.
- The `h1` runs from 637 to 790px.
- `--space-7` is 48px.

## N2 · Home token preview: quieter, with the same words
In the **Home preview only** (`.tool-preview .token-notes`); the tool page is unchanged:
1. **Order:** move the "Notes" section after the Header and Payload panels, and the Issued at and Expires rows. The decoded token leads, and the notes annotate it.
2. **Type:** the note text is `--size-small` in `--ink-2`.
3. **Labels:** "Unsecured." and "Expired." are weight 600 in `--ink-2`. **No `--error` anywhere on Home.**
4. **Heading:** "Notes" (`h3`) keeps the same style as "Header" and "Payload".
5. **Wording:** character for character as now. Don't touch `token-copy.ts`.

**AC:**
- On `/`, no element in `main` has a computed colour equal to `--error`.
- The notes section comes after `#preview-payload`'s section in the DOM.
- The note text is identical to `/tools/token-inspector/` with the sample token.
- `/tools/token-inspector/` is pixel-identical to before at 360 and 1280px.

## N3 · Detail readout rule: the spec was wrong, and the implementation follows the spec
DESIGN §6 now says the detail readout follows §7.5.
- **Fix:** the detail readout rule is `max(figure width, readout text width)`, starting at the figure's left edge. It is not the content width.
- **AC:** at 1280 and 1440px the rule's width equals the SVG's width ±1px (the SVG is 647px wide today; with the new cap, about 601px at 1280×800). At 360px it equals the figure width.

## N4 · Space between the readout and the title
- **Fix:**
  - the title block starts `--space-7` (48px) below the readout's bottom;
  - the detail cap changes from `min(56svh, 600px)` to **`min(52svh, 600px)`**.
- At 800px the cap's 32px saving pays for the extra 32px of gap, so the F6 first-screen criterion holds.
- **AC:**
  - gap from the readout's bottom to the `h1` top = 48 ± 2px at 768, 1280 and 1440px;
  - F6 still passes: the `h1` is in the first viewport at 1280×800, 1440×900 and 768×1024, for default content and for 70-character synthetic titles measured without the notice;
  - below 768px the gap is also `--space-7`.

## N5 · Row readouts always use the two-line form
- **Fix:** every row figure (`.plot--row`, on `/`, `/projects/`, `/tools/` and "Next project") uses the deliberate two-line readout at every width: `seed {slug}` / `n segments · length l u`. The rule stays `max(figure, text)`, which for current slugs is now the figure width.
- **AC:**
  - row readouts show 2 lines at 360, 768, 1024, 1280 and 1440px;
  - at 1280px every row rule equals its figure width ±1px for the default and synthetic seeds;
  - hero, detail, end and About readouts are unchanged (one line where the column fits).

## Enlarged text (P04 L1 and the pre-existing 200% overflow): now in §7.5
- **Fix:** an item may wrap inside itself, between words, **only** when that item alone is wider than its column. For example, `.readout-measure` and the construction readout spans become `white-space: normal` when the container is narrower than the item.
- **AC:** at 200% text, at 320, 360 and 1280px, no readout's `scrollWidth` exceeds its width. At 100% text, nothing changes.

## L2 · Pen labels at 320px: lower the threshold
- **Fix:** lower the `.construction-labels--mobile` container threshold from `20rem` to **`17rem`**. At 320px (280px column), place the labels with the existing candidates, stacking where needed. Add 320px to the spec loop.
- They are omitted only with enlarged text when no candidate clears 4px. DESIGN §7.3 now says exactly that.
- **AC:**
  - at 320, 360 and 390px, both pen labels are drawn inside the SVG with 0 collisions;
  - at 200% text they may be omitted, and the "How this figure was built" list still gives the start and end.
- **If a label can't be placed at 320px at 100% text, report it to P01 rather than dropping it.**

## Not changed
Hero, About and end figures' readouts at 100% text; the tool page notes; every figure's path.
