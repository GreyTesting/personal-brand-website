# Design

> Pending Gate A. P01 (Creative Director) maintains this file. Until a direction is approved, it holds shared principles only. Each concept's own system lives in its brief (below) and its prototype branch.

## Brand foundation (Cycle 00/01)
| Document | Purpose |
|---|---|
| [`brand/positioning.md`](brand/positioning.md) | Audience, positioning, attributes, voice and tone, what the brand is not |
| [`brand/information-architecture.md`](brand/information-architecture.md) | Navigation, page purposes, URL scheme, content models |
| [`brand/content-fixture.md`](brand/content-fixture.md) | The single shared placeholder content set every prototype must use |
| [`brand/skills-evaluation.md`](brand/skills-evaluation.md) | Third-party design skills inspected (with SHAs), Apple HIG principles, and the full project design language |
| [`brand/monogram/`](brand/monogram/README.md) | Nine hand-built CG monogram explorations with 16/32px render checks |
| [`brand/briefs/concept-a.md`](brand/briefs/concept-a.md) | **A "Margin"**: Editorial Precision. Light-first, book-like reading column with a margin of precise notes; portrait slot |
| [`brand/briefs/concept-b.md`](brand/briefs/concept-b.md) | **B "Plotted"**: Engineering Identity. Dark-first graphite; deterministic plotted line figures generated from each item's name |
| [`brand/briefs/concept-c.md`](brand/briefs/concept-c.md) | **C "Grey Scale"**: Personal Signature. Real grey surfaces; the monogram's tile construction becomes the site's whole graphic system |

## Shared principles
- **Individuality first.** The site must read as designed around Callum Grey, through a coherent design language rather than effects.
- **Subject first.** Every expressive choice comes from Callum's world (engineering, making, careful security thinking), never from the "personal site" category default.
- **One bold thing per page.** Each page has exactly one memorable element (the concept's signature motif). Everything around it is quiet.
- **Editorial clarity** (Apple): deliberate type, restraint, purposeful space; hierarchy from scale, weight and position, not effects.
- **Craft and precision** (Linear): consistent component behaviour, small details, crisp states.
- **Engineering credibility** (Vercel): technical clarity, strong visual communication.
- **Structure must mean something.** Rules, numbers, labels and markers only when they encode information. Numbering only for real sequences.
- **Monospace is for data** (code, measurements, tool input and output), never a "technical" costume.
- **Security is shown through behaviour** (client-side tools, no trackers, exact copy, a visible security policy), never through imagery.
- **Honest content.** Placeholders stay visibly `[PLACEHOLDER: …]`. Nothing is invented.
- **Light and dark** are both first-class. Which one leads is chosen from the reader's situation, not by "tech = dark".

## Motion
- Decide by frequency: navigation and frequent controls change instantly (≤ 120ms colour or opacity). At most **one authored motion moment** per page, played once.
- `transform` and `opacity` by default; `stroke-dashoffset` and `clip-path` only for the authored moment. Ease-out curves, never `transition: all`, nothing scales from 0.
- No scroll-triggered section fades, parallax, cursor effects or loops.
- `prefers-reduced-motion: reduce`: final state immediately; at most a 120ms opacity cross-fade.

## Typography
Open-licence (SIL OFL) families only, self-hosted and subset, with metric-adjusted fallbacks. Body measure 60–75ch. Sentence case everywhere, no all-caps labels. Curly quotes, real ellipses, `tabular-nums` for figures. Layout survives 200% text zoom.

## Avoid
Generic AI/SaaS templates · dashboard-first layouts · card grids and indiscriminate bento · heavy gradients, glow, glassmorphism · shields, padlocks, hacker imagery · badge and pill clutter · excessive rounded containers · decorative motion · generic taglines or invented stats.

Also the common tells of generated design: warm cream with a terracotta accent; near-black with a single acid accent; dense broadsheet hairline columns; tracked-out eyebrow labels above headings; middle-dot meta strings as decoration; `→` appended to every link; single headline words picked out in italic or colour; side-stripe borders; gradient text; unicode or emoji used as icons.

## Accessibility baseline
WCAG 2.2 AA · visible `:focus-visible` rings themed from the palette · keyboard complete with a skip link · `prefers-reduced-motion` and `prefers-color-scheme` honoured · text contrast ≥ 4.5:1 (≥ 3:1 for large text and meaningful UI) · touch targets ≥ 44×44px · semantic HTML first.

## Review checklist
P02 self-check and P04 review use: this file; the concept brief; the Vercel Web Interface Guidelines snapshot (`vercel-labs/web-interface-guidelines@434b7f91364665f2f733b310ec54809bf8f37937`, SHA-256 `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`); axe. Critique is done from rendered screenshots at 360, 768 and 1280+ px, in both themes and with reduced motion.
