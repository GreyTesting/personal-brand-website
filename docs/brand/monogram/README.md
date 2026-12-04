# CG monogram explorations

Owner: P01. Status: explorations for Gate A, not final artwork.

Each SVG is hand-written: coordinates computed by hand on a 64-unit square (B1 uses a 16-unit grid). No typeface outlines are traced, no existing logo is a starting point, and no generator was used. Every file uses `currentColor`, so it takes the surrounding text colour in light and dark themes. Each has a `<title>` for assistive technology.

**How the size check was done:** `check-sheet.png` is a headless Chrome render (device scale 1) of every SVG at 128px, 32px and 16px, on the light (`#F4F5F6`/`#16181B`) and dark (`#17191C`/`#E9E8E4`) neutrals. `check-small-sizes-zoomed.png` enlarges the 32px and 16px renders 2× with nearest-neighbour scaling so the real pixels can be judged. Verdicts below are from those renders.

**Originality caveat:** C and G share most of their geometry, so any geometric CG sits near common forms. The circular G with a horizontal bar (A3, C2) is a common construction. Before any mark is final, P04 or the owner should do a visual similarity search against registered marks. Treat A3 and C2 as the most exposed.

| File | Concept | 32px | 16px | Recommendation |
|---|---|---|---|---|
| `a1-thick-thin.svg` | A | Pass: reads "CG", the weight contrast is visible | Marginal: reads as a "cG" smudge | **A primary** (site header ≥ 24px) |
| `a2-caption-mark.svg` | A | Pass | Marginal: the rule survives, the letters thin out | **A lockup**: signature or footer, ≥ 40px |
| `a3-nested.svg` | A | Pass | Fail: the inner c closes up | Reject as favicon; at most a large-format variant |
| `b1-native-grid.svg` | B | Pass | **Pass**: pixel-exact | **B favicon** (16/32) |
| `b2-plotted-trace.svg` | B | Pass | Marginal: terminal dots blur into the strokes | B large-format only (motif reference) |
| `b3-shared-baseline.svg` | B | Pass | Pass (slightly heavy) | **B primary** |
| `c1-tiles.svg` | C | Marginal | Fail: reads as quotation marks | Keep as the *construction system* for C, not as the favicon |
| `c2-seal.svg` | C | **Pass** | **Pass**: the strongest of all nine | **C primary and favicon** |
| `c3-signature-flourish.svg` | C | Pass | Fail: the flourish fills in | C lockup (signature, ≥ 48px) |

## Concept A: Editorial Precision

**A1 Thick and thin interlock.** Two circular letters of equal radius set so that the G's left side passes through the open mouth of the C. The C is drawn at a hairline weight (3.5 units) and the G at a heavy weight (6 units). That contrast comes from the thick and thin strokes of editorial type, without borrowing any typeface's letterforms. Callum (lighter, personal) leads into Grey (heavier, the surname that carries the brand). The interlock says "one person, one mark" more quietly than a container would. It is open and airy at header sizes. At 16px the contrast collapses, so A's favicon should use a heavier single-weight cut of the same geometry (to be drawn at Gate A if A wins).

**A2 Caption mark.** Narrow, constructed letters on a 6-unit corner radius, sitting on a hairline caption rule that starts under the C and runs off the right edge of the artboard. In use, the rule keeps going: it becomes the caption and margin rule that runs through Concept A's layouts, so the mark and the page share one device. It is best as a signature or footer lockup, where the rule can extend into the layout.

**A3 Nested.** A large G whose bar points into the mouth of a small c inside its counter: Grey holding Callum. It works at display size and at 32px. At 16px the inner c closes up, which fails the favicon check. It is also the closest of the A set to common geometric G forms. It is kept on record to show why it was set aside.

## Concept B: Engineering Identity

**B1 Native grid.** Drawn on the favicon's own 16×16 pixel grid with 2-unit strokes and integer coordinates only (`shape-rendering: crispEdges`), so at 16px every edge lands on a whole pixel and nothing is anti-aliased. The idea is to design for the constraint instead of shrinking a large mark. That is an engineering stance and a quiet nod to resolution-aware craft. At large sizes it reads as a crisp squared CG. Its weakness is that the G's bar is only one unit deep, so it relies on the lower-right spur to read as a G.

**B2 Plotted traces.** Each letter is a single orthogonal path with 45° chamfers, with filled dots where the pen goes down and lifts. That ties directly to Concept B's plotted-line illustration system. Shown large it explains the motif well. At small sizes the dots blur into the strokes, and it sits close to printed-circuit imagery. Use it for large-format illustration only, never as the primary mark.

**B3 Shared baseline.** The C and G stand on one continuous baseline: a single stroke runs along the C's top and stem, across the shared floor and up into the G's spur and bar, and the G's own top and stem stand on that floor. The idea is a shared foundation: two names, one structure. It is heavy, square-ended and legible at every tested size, and it reads as something constructed rather than lettered.

## Concept C: Personal Signature

**C1 Tiles.** Each letter is assembled from a 2×3 grid of 10-unit tiles drawn from a four-piece set: square, quarter-disc (in four rotations), half-tile and empty. The monogram is a demonstration of a system: the same tile set builds Concept C's section markers, dividers, list markers and page ornaments, so the whole site is visibly "made from the mark". As a standalone glyph it fails at 16px (it reads as quotation marks), so it is the construction kit rather than the logo.

**C2 Seal.** Circular C and G cut out of a solid square with a 3-unit corner radius, like a personal seal pressed into a document: the oldest form of signature. Solid shapes with negative letters give the strongest small-size result of all nine, and the square fits favicons, social avatars and Open Graph images without extra framing. The circular letters can be redrawn on C1's tile geometry if Concept C is chosen, which would also reduce resemblance to common geometric G forms (see the caveat above).

**C3 Signature flourish.** Circular monoline letters where the G's spur keeps going: down past the baseline, then back under both letters as an underline, the way a hand-signed name is underscored. It is personal without imitating handwriting. It is a lockup for the footer, About page sign-off and email signature at ≥ 48px. It fails at 16px by design and must never be the favicon.
