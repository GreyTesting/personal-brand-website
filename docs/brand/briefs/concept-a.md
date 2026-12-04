# Prototype brief: Concept A, "Margin" (Editorial Precision)

Owner: P01. Audience: the P02 implementer of this prototype. This brief stands alone. It is built on the platform P03 provides (Next.js App Router, TypeScript, Tailwind) and uses the shared content in `docs/brand/content-fixture.md`, word for word.

## 1. The idea in one sentence
**A personal site set like a well-made book: a wide reading column, a margin that carries the notes, dates and captions, and a single portrait that gives the page a human centre.**

The memorable thing is the **margin**. On every page a narrow right-hand column holds the precise, secondary information (dates, roles, stack, captions, sidenotes), so the main column can stay calm and readable. Precision is shown by how carefully things are placed, not by technical decoration.

## 2. Light and dark
- **Light-first.** The use scene is daytime reading on a laptop by a hiring manager or peer, often long-form. Light paper with dark ink suits sustained reading.
- **Dark is a full, equal-quality theme**, not an inversion: same hierarchy, re-tuned values (below). It follows `prefers-color-scheme` by default, and a text toggle in the footer ("Light", "Dark", "System") persists the choice in `localStorage`. No flash of the wrong theme: set the class before paint.
- Set `color-scheme` and `<meta name="theme-color">` for both.

## 3. Typography
| Role | Family | Source | Licence |
|---|---|---|---|
| Display and body | **Newsreader** (variable: `opsz` 6–72, `wght` 200–800, roman and italic) | Production Type, `github.com/productiontype/Newsreader` / Google Fonts | SIL OFL 1.1 |
| Margin, captions, navigation, UI | **Public Sans** (variable `wght` 100–900) | USWDS, `github.com/uswds/public-sans` / Google Fonts | SIL OFL 1.1 |

Verify the `OFL.txt` in the downloaded package and record the version in `/colophon`. Self-host (`next/font/local` or as P03 decides), subset Latin, `font-display: swap`, with metric-adjusted fallbacks (Georgia for Newsreader, Arial for Public Sans).

**Scale (rem; 1rem = 16px; fluid between 360px and 1280px with `clamp()`):**
| Token | Size | Line height | Family / settings |
|---|---|---|---|
| `display` | 2.75 → 4.5rem | 1.04 | Newsreader, `opsz` auto, wght 400, tracking −0.02em |
| `h1` | 2.25 → 3.25rem | 1.08 | Newsreader 400, −0.015em |
| `h2` | 1.5 → 2rem | 1.15 | Newsreader 500 |
| `h3` | 1.25rem | 1.3 | Newsreader 600 |
| `body` | 1.125 → 1.25rem | 1.6 | Newsreader 400, `opsz` auto |
| `margin` | 0.875rem | 1.45 | Public Sans 400, tracking +0.005em, `tabular-nums` for dates |
| `ui` | 0.9375rem | 1.3 | Public Sans 500 (nav, buttons) |

- Measure: body column 60–68ch.
- Italic is for titles of works and genuine emphasis only. **Never** italicise or recolour a single word in a headline for effect.
- Sentence case everywhere. No all-caps labels and no letter-spaced eyebrows.
- Hanging punctuation on pull quotes (`hanging-punctuation: first` with a negative-indent fallback).

## 4. Colour tokens (contrast checked, WCAG 2.2 AA)
Ratios were computed with the WCAG relative-luminance formula against the page background.

**Light**
| Token | Hex | Use | Contrast vs `bg` |
|---|---|---|---|
| `bg` | `#F5F6F4` | Page (cool neutral paper, deliberately *not* cream) | — |
| `ink` | `#1B1E24` | Body and headings | 15.40:1 |
| `ink-2` | `#4A505A` | Margin text, captions, metadata | 7.49:1 |
| `accent` | `#8E2234` | Links, focus ring, current nav item (garnet ink) | 7.98:1 |
| `accent-hover` | `#6E1626` | Link hover and press | 10.73:1 |
| `ui-border` | `#80858D` | Input borders, toggle outlines (meaningful UI) | 3.42:1 |
| `rule` | `#BFC3C9` | Decorative hairlines only, never the sole carrier of meaning | 1.63:1 (decorative) |
| `slot` | `#E4E6E8` | Portrait placeholder fill | 1.15:1 (the slot's label text uses `ink-2`) |

**Dark**
| Token | Hex | Contrast vs `bg` |
|---|---|---|
| `bg` | `#16181C` | — |
| `ink` | `#ECEDEA` | 15.12:1 |
| `ink-2` | `#A7ABB2` | 7.71:1 |
| `accent` | `#E8909C` | 7.53:1 |
| `ui-border` | `#6E747C` | 3.77:1 |
| `rule` | `#4A4F57` | 2.16:1 (decorative) |
| `slot` | `#22252A` | 1.16:1 (label uses `ink-2`) |

Selection: `accent` at 18% opacity behind `ink` text. Caret colour: `accent`. Focus ring: 2px solid `accent`, 3px offset, on `:focus-visible` only. Link underline: 1px, `text-underline-offset: 0.2em`, colour `accent` at 40% opacity, full opacity on hover.

## 5. Grid and layout grammar
- **Desktop (≥ 1024px):** 12-column grid, max content width 1240px, 24px gutters, outer margins `clamp(24px, 6vw, 96px)`.
  - **Reading column:** columns 2–8 (7 columns).
  - **Margin column:** columns 10–12 (3 columns). This is where dates, roles, stack, captions and sidenotes live, aligned to the baseline of the paragraph they annotate.
  - Column 1 and column 9 stay empty. They are the breathing space.
- **Tablet (768–1023px):** reading column spans columns 1–8 of an 8-column grid; margin notes become **inline asides** directly below their paragraph, set in `margin` style with a left indent of 1.5em (no stripe or border).
- **Mobile (< 768px):** single column with 20px side padding; margin notes inline as on tablet.
- Vertical rhythm: an 8px base. Space above a heading is about twice the space below it. Sections are separated by space (96–160px desktop), not boxes. There are no cards anywhere.
- Alignment: everything left-aligned. Nothing centred except the 404 page.

## 6. Signature motif: the margin
- Every list item (project, article, experience entry) is a row: title and summary in the reading column; the year, role or type in the margin column on the same baseline.
- Sidenotes in articles: numbered sidenotes (a real sequence, so numbering is appropriate) sit in the margin on desktop and become tap-to-expand inline notes on mobile (a `<button aria-expanded>` with the note number).
- **The caption rule:** a single 1px `rule` line starting at the margin column and running to the right page edge (it bleeds), used only above a caption or image credit. It mirrors the monogram lockup.
- **Portrait slot (Home and About):** a 4:5 rectangle in the reading column's right half (desktop) or full width (mobile), `slot` fill, with the label "[PLACEHOLDER: portrait, awaiting owner photo]" in `margin` style at the lower left, and a caption below it on the caption rule. No stock image, no AI face, no silhouette illustration. When a real photo arrives, it is shown in colour, uncropped from the original framing, with `width` and `height` set.

## 7. Motion
- **One authored moment:** on the first visit to Home only (tracked with `sessionStorage`), the margin column notes appear after the main text has rendered: opacity 0 → 1 and translateX 8px → 0, 360ms, `cubic-bezier(0.22, 1, 0.36, 1)`, staggered 40ms per note, at most six notes. It says "the details arrive second" and then never repeats.
- Everything else is instant or near-instant: link colour 120ms ease-out; theme change has no transition; navigation uses no page transitions.
- Sidenote expand on mobile: height via `grid-template-rows: 0fr → 1fr`, 200ms ease-out.
- **Reduced motion (`prefers-reduced-motion: reduce`):** no translate. Notes render immediately in the final state. The sidenote expands instantly.
- Never: scroll-triggered reveals, parallax, hover lifts, cursor followers.

## 8. Homepage section plan (top to bottom)
1. **Header:** A1 monogram (24px height, links home) on the left; nav on the right (About, Experience, Projects, Tools, Writing, Contact) in `ui` style; the current page in `accent`.
2. **Opening:** `display` "Callum Grey" in the reading column; the `roleLine` below in `h2` size and weight 400; the `intro` in `body`. In the margin column: `currentFocus` as a margin note. The portrait slot sits to the right of the opening on desktop (columns 6–8 of the reading area, with the name and intro in columns 2–5) and below the intro on mobile.
3. **Selected projects:** heading "Selected projects". Three rows (fixture projects 1–3): `h3` title and summary in the reading column; year, role and type in the margin. The whole row is one link. Hover underlines the title; no movement.
4. **A tool:** heading "Tools". One row for Token inspector with its `purpose` and its privacy line in the margin. Link: "Open the token inspector".
5. **Writing:** heading "Writing". Three rows: title and dek; date in the margin (`tabular-nums`).
6. **Contact line:** a single `h2`-size sentence from the fixture contact line, followed by the email placeholder as text.
7. **Footer:** caption rule; A2 lockup; nav repeated; Security, Colophon and the profile placeholders; the theme toggle; the © line.

No hero CTA buttons, no stats, no logo wall, no testimonial.

## 9. Secondary page: Project detail (`/projects/ledger-of-changes`)
- Breadcrumb as plain text above the title: "Projects" as a link (no chevrons, no "Home").
- `h1` title (it wraps gracefully; test the long title of project 3 as well).
- Opening paragraph = `summary` in `body` at 1.25× size.
- **Margin column holds the fact sheet**, top-aligned with the title: Year, Role, Type, Stack (plain comma-separated text, never pills), Links. On mobile the fact sheet becomes a definition list (`<dl>`) directly under the summary.
- Body sections with `h2` headings: Context, Constraints, Approach, Outcome (omit Outcome if empty; never invent).
- Media figures sit in the reading column with the caption on a caption rule in the margin.
- End: "Next project" as one row (title + year in the margin), then the contact line.

Also build the **Projects index** (rows as on Home, plus the `type` in the margin) and the **Token inspector** page (states: empty, valid, invalid, with the privacy line in the margin). The other pages may be stubs with the shared header and footer.

## 10. Mobile approach (360–767px)
- Header: monogram left; a text button "Menu" right, which opens a full-screen sheet listing the nav in `h2` size. Focus is trapped; `Esc` and the close button ("Close") return focus to "Menu".
- The margin becomes inline asides (see section 5). Nothing is hidden that exists on desktop.
- Portrait slot: full width, 4:5, after the intro.
- Touch targets ≥ 44×44px. Body text never below 1.0625rem.
- Test at 360px with 200% text zoom: no horizontal scroll, no clipped text.

## 11. Monogram
- **Primary:** `docs/brand/monogram/a1-thick-thin.svg` in the header, at ≥ 24px height, coloured `ink`.
- **Lockup:** `a2-caption-mark.svg` in the footer, where its rule extends to the page edge.
- **Favicon:** A1 does not hold at 16px. For the prototype, use A1 at 32px and accept the weaker 16px result. Note it in the prototype README; a heavier favicon cut is a Gate A follow-up.

## 12. Don'ts (specific to this concept)
- No cream or beige paper, no terracotta or clay accent, no italic-accented headline words. This concept must not drift into the generic "editorial AI" look.
- No dense multi-column newspaper layouts and no rules between every section. Space separates; the caption rule is the only line.
- No drop caps, ornaments, fleurons or faux-vintage textures.
- No cards, pills, badges, shadows, gradients, glass or glow.
- No monospace anywhere except the Token inspector's input and output.
- No stock photos and no AI-generated people. The portrait slot stays an honest empty slot.
- No security imagery (locks, shields, keys, code rain).
- No `→` arrows added to links by habit; links are underlined text.

## 13. Acceptance criteria
1. Uses the content fixture exactly; every placeholder is visibly marked; nothing is invented.
2. Home, Projects index, Project detail (`ledger-of-changes`) and Token inspector (all three states working) are implemented; other nav routes resolve to stubs.
3. Desktop shows the margin column on every implemented page; tablet and mobile show inline asides with no lost content.
4. The portrait slot renders at 4:5 with its placeholder label in both themes.
5. Both themes are implemented, and every token pair matches the tables above (spot-check with a contrast tool on the rendered page).
6. Exactly one authored motion moment; reduced motion verified with the media emulation in DevTools or Playwright.
7. Keyboard: skip link, visible focus on every interactive element, mobile menu traps focus and returns it.
8. axe reports no serious or critical violations on the implemented pages.
9. No layout shift from fonts (CLS < 0.05 on Home); fonts self-hosted.
10. Screenshots delivered at 360, 768 and 1280px in light and dark, plus one reduced-motion capture, for P01 critique.
