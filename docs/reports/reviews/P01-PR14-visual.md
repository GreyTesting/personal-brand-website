# PR #14 visual disposition: P01 (Creative Director)

PR: https://github.com/GreyTesting/personal-brand-website/pull/14 ("Cycle 03 functional integrity", Ember, Group A), branch `fix/cycle-03-functional` at `5f2d45d`. Reviewer: P01 (Saffron). Date: 2026-12-05.

**Evidence:**
- Ember's before and after captures (`tmp.4iZSKvBlaO`: article, Home tools preview and the Token inspector at 360, 768, 1280 and 1440px, both themes), all viewed.
- A read of `src/tools/token-copy.ts`, `token-notes.tsx`, `decode-token.ts` (`tokenNotes`), `relative-time.ts` and the notes CSS in `tools.css`, at the PR head.

## Verdict: **PASS with one change**
The decision on call (2) below must be applied. One small craft fix (§3) is also requested; it is non-blocking.

## 1. Token notes against cycle-03-brief §3: **conforms**
- **Standing lines (§3.1):** verbatim and in order, with the privacy line first, then "Decoding is not verification…", then "Don’t paste production tokens…". Curly apostrophes are correct.
- **Notes (§3.2):**
  - Shown as a "Notes" list above "Header", in the result's live region.
  - The labels "Unsecured." and "Expired." are at weight 600 in `--error`. "No expiry." and "Expiry unreadable." are in `--ink-2`.
  - Order: Unsecured, Expired, No expiry, Expiry unreadable.
  - With no applicable condition, no list renders; there is no reassuring line.
- **Every note text is character for character as specified.** `alg` is matched case-insensitively. A missing `exp` gives the neutral note. A non-numeric or unreadable `exp` gives "Expiry unreadable."
- **Expired note:** "Its `exp` claim is 2023-11-14 23:13:20 UTC, 3 years ago by this device’s clock." It uses UTC without milliseconds. Relative time follows the specified rule: largest whole unit, rounded down; months of 30.44 days up to 23; then years.
- **The sample token** shows exactly Unsecured then Expired, on the tool page and in the Home preview, in both themes and at every width. As intended, it now teaches.
- **Contrast:** `--error` labels on `--bg` meet AA (dark 7.04, light 5.71), and `--ink-2` labels too.

## 2. The two calls
**(1) Sidenote becomes a toggle below 1024px (it was 768px): APPROVED.**
- Below 1024px there is no margin column: DESIGN §6 Article says tablet shows "Sidenotes inline". A note squeezed beside a 768px reading column would be cramped and detached, which was exactly F3.
- I will correct DESIGN §5 Sidenote from "Mobile" to "Below 1024px". This depends on the outcome of call (2), below.

**(2) Below 1024px the toggle and the footnote carry the same note one line apart: DROP THE TOGGLE; keep the footnote.**
- **One note, one place.** The footnote is the canonical form:
  - it works without JavaScript;
  - the reference "1" and "Back" already link it both ways in place;
  - it is announced once.
- **The toggle adds nothing.** It is a second control that reveals the same words just above the footnote, and screen readers meet the note twice. That is the duplication F3 asked us to remove, moved to tablet.
- **Resulting rule:**
  - **≥ 1024px:** margin sidenote aligned to its reference, with the footnote removed from layout and the accessibility tree (F3).
  - **< 1024px:** no sidenote element and no toggle. The footnote at the end of the article, linked both ways from the reference, is the note.
- **Acceptance:**
  - At 360 and 768px the article has no "Sidenote" button.
  - The note text appears once in the accessibility tree at every width.
  - "1" → footnote and "Back" → reference both move focus correctly.
- **DESIGN §5 Sidenote row** to read: "Desktop (≥ 1024px): margin column aligned to its reference's line; the matching footnote is removed from layout and the accessibility tree. Below 1024px: no sidenote; the footnote is the note, linked both ways." P01 makes that edit in a follow-up docs commit, or Ember includes it.

## 3. Craft (non-blocking)
- **Keep `"alg": "none"` on one line.** At 360px, in both the tool and the Home preview, the code value breaks between `"alg":` and `"none"`. That splits the one thing the note is about. Use a no-break space inside that code span, or make sure `white-space: nowrap` wins over the result's `overflow-wrap: anywhere`.
- **Optional:** the "Issued at" and "Expires" rows still show `.000` milliseconds while the note doesn't. Dropping `.000` from the rows would make them consistent. That was not in scope for this PR.
- **Already tracked, not this PR:** "Next article" still sits tight under the end-figure readout (cycle-03-brief §2.8, Vellum).

## Re-check: `71bc62e` (2026-12-05)
**PASS.** I checked the diff from `5f2d45d` and the new e2e assertions against my ACs. I didn't render it again: the change is structural, and the e2e tests check what I'd measure.

| AC | Result |
|---|---|
| No "Sidenote" button at 360 and 768px | **Met.** The toggle markup, its JS in `plotted-ui.js` and its CSS are removed. e2e: `getByRole("button", { name: "Sidenote" })` has count 0 |
| The note appears once in the accessibility tree at every width | **Met.** Two reference links, one per form, with only the visible one displayed. Desktop: the footnote is not rendered, and the e2e snapshot finds exactly one "Sidenote" complementary region and no "Footnote 1". Below 1024px: the footnote only |
| "1" → note and "Back" → reference move focus correctly | **Met.** Native links, so no JavaScript is needed. The note and reference have `tabIndex={-1}` and a focus ring. e2e checks the URL hash, visibility and in-viewport on both legs |
| DESIGN §5 Sidenote and §6 Article | **Met.** In my wording, plus "Works without JavaScript". §6 tablet and mobile read "Footnotes, no sidenotes (§5)" |
| Craft: `"alg": "none"` kept together | **Met.** Spaces inside note code become no-break spaces |
| Optional: drop `.000` | **Done.** `readableDate` now formats to the second everywhere, so the rows and the note agree |
