# Shared content fixture (Cycle 01 prototypes)

Owner: P01. **Every prototype uses exactly this content**, word for word, so the three concepts are compared on design rather than copy. Do not add, remove or "improve" items. If a layout needs more text than is here, the layout must adapt.

## Rules
- The only owner-verified item is the name **Callum Grey**. Everything else is a placeholder.
- In data: every item carries `placeholder: true` (except `name`).
- In the UI: placeholder copy is rendered **as written below, including the `[PLACEHOLDER: …]` wrapper**, so nobody mistakes it for a real claim. Prototypes may style the wrapper subtly (for example a dotted underline and a tooltip), but it must stay visible, readable and present in screenshots.
- Organisation names are deliberately generic. Never substitute a real employer, client, product or logo.
- Dates are placeholders too: they are shown as `[PLACEHOLDER: 20XX]`-style values so no timeline is implied.
- Lengths are realistic on purpose (some long, some short) to test layout resilience.

## Profile
| Field | Value |
|---|---|
| `name` | Callum Grey *(verified)* |
| `roleLine` | [PLACEHOLDER: Engineer working across software, infrastructure and security] |
| `intro` (home, ≤ 40 words) | [PLACEHOLDER: I design and build dependable software and the systems around it, with a habit of asking how things fail. This site collects my projects, small tools and notes.] |
| `longIntro` (about) | [PLACEHOLDER: Two to three paragraphs about background, approach and current focus, to be written by the owner. Prototypes may repeat this placeholder line three times as three paragraphs to test long-form layout.] |
| `currentFocus` | [PLACEHOLDER: Currently focused on secure-by-default developer tooling] |
| `email` | [PLACEHOLDER: email address] *(render as text, not a working `mailto:`)* |
| `profiles` | [PLACEHOLDER: GitHub], [PLACEHOLDER: LinkedIn] *(render as text links to `#`)* |
| `portrait` | none supplied. Concepts that use a portrait show an empty, labelled slot: "[PLACEHOLDER: portrait, awaiting owner photo]" at a fixed aspect ratio (4:5). Never use a stock photo, an AI-generated face or a silhouette illustration. |
| `location` | omitted |

## Projects (3)
### 1. `ledger-of-changes`
- **title:** [PLACEHOLDER: Ledger of Changes]
- **summary:** [PLACEHOLDER: An append-only audit trail for configuration changes, designed so tampering is detectable.]
- **year:** [PLACEHOLDER: 20XX]
- **role:** [PLACEHOLDER: Sole engineer]
- **type:** software
- **stack:** [PLACEHOLDER: TypeScript, PostgreSQL, Merkle trees]
- **context:** [PLACEHOLDER: Why the problem mattered, in two or three sentences.]
- **constraints:** [PLACEHOLDER: The honest limits of the project.]
- **approach:** [PLACEHOLDER: The key decisions and trade-offs, in three short paragraphs. Prototypes may repeat this line to fill three paragraphs.]
- **outcome:** [PLACEHOLDER: Verified outcome, or omitted.]
- **links:** [PLACEHOLDER: Source] (repo), [PLACEHOLDER: Write-up] (writeup)
- **featured:** 1

### 2. `quiet-hours`
- **title:** [PLACEHOLDER: Quiet Hours]
- **summary:** [PLACEHOLDER: A small scheduling service that batches non-urgent alerts so on-call engineers can sleep.]
- **year:** [PLACEHOLDER: 20XX]
- **role:** [PLACEHOLDER: Lead engineer]
- **type:** system
- **stack:** [PLACEHOLDER: Go, Redis]
- (other fields as project 1)
- **featured:** 2

### 3. `paper-trail`
- **title:** [PLACEHOLDER: Paper Trail: a study of how small teams document incidents]
  *(deliberately long title, to test wrapping)*
- **summary:** [PLACEHOLDER: Research notes and a template for writing incident reviews people actually read.]
- **year:** [PLACEHOLDER: 20XX]
- **role:** [PLACEHOLDER: Author]
- **type:** research
- **stack:** none *(tests the empty state)*
- **featured:** 3

## Tools (2)
### 1. `token-inspector`: the example client-side utility
- **title:** Token inspector
- **purpose:** Decode a JSON Web Token's header and payload to read its claims.
- **category:** inspect
- **runtime:** client
- **inputs:** one textarea "Token", up to 16 KB, validated as three base64url segments separated by dots.
- **privacy:** Runs entirely in your browser. Nothing is sent or stored.
- **limitations:** Decodes only. It does not verify signatures, so never trust a token just because it decodes.
- **states to show in prototypes:** empty; valid (pretty-printed header and payload, `exp` and `iat` shown as readable dates); invalid ("That isn't a valid token. A token has three parts separated by dots.").
- **sample input (synthetic, unsigned, safe to publish):**
  `eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJkZW1vLXVzZXIiLCJuYW1lIjoiRXhhbXBsZSBVc2VyIiwiaWF0IjoxNzAwMDAwMDAwLCJleHAiOjE3MDAwMDM2MDB9.`
  (header `{"alg":"none","typ":"JWT"}`, payload `{"sub":"demo-user","name":"Example User","iat":1700000000,"exp":1700003600}`)
- **placeholder:** false for the functional description; the tool must work. Coordinate with P03 if the platform example utility differs; the fixture follows the platform's choice.

### 2. `text-hasher`
- **title:** [PLACEHOLDER: Text hasher]
- **purpose:** [PLACEHOLDER: Compute a SHA-256 digest of text using the browser's Web Crypto API.]
- **category:** generate
- **privacy:** Runs entirely in your browser. Nothing is sent or stored.
- **status in prototypes:** listed on the Tools index only; no working page is required.

## Writing / Insights (3 titles)
| slug | title | dek | date |
|---|---|---|---|
| `threat-models-for-small-teams` | [PLACEHOLDER: Threat modelling for teams of three] | [PLACEHOLDER: A lightweight way to ask "what could go wrong?" before it does.] | [PLACEHOLDER: 20XX-XX-XX] |
| `boring-infrastructure` | [PLACEHOLDER: In praise of boring infrastructure] | [PLACEHOLDER: Why the most reliable systems I've seen were the least interesting.] | [PLACEHOLDER: 20XX-XX-XX] |
| `reading-logs` | [PLACEHOLDER: Notes on reading logs like a detective] | [PLACEHOLDER: Short.] | [PLACEHOLDER: 20XX-XX-XX] |

Article body (if a prototype renders an article): [PLACEHOLDER: Article body.] repeated as six paragraphs, with one `h2`, one code block (the token sample above), one sidenote and one footnote.

## Experience (3 entries)
| id | organisation | title | start–end | summary |
|---|---|---|---|---|
| `role-3` | [PLACEHOLDER: A technology company] | [PLACEHOLDER: Senior engineer] | [PLACEHOLDER: 20XX]–present | [PLACEHOLDER: One or two sentences describing scope and focus, without internal or customer detail.] |
| `role-2` | [PLACEHOLDER: A financial services organisation] | [PLACEHOLDER: Engineer] | [PLACEHOLDER: 20XX]–[PLACEHOLDER: 20XX] | [PLACEHOLDER: One or two sentences.] |
| `role-1` | [PLACEHOLDER: A university or first employer] | [PLACEHOLDER: Graduate or first role] | [PLACEHOLDER: 20XX]–[PLACEHOLDER: 20XX] | [PLACEHOLDER: One sentence.] |

Each entry has `highlights`: two items of `[PLACEHOLDER: Verified highlight.]`.

## Contact
- **heading:** Contact
- **line:** [PLACEHOLDER: Email is the best way to reach me. I read everything and reply when I can.]
- **email:** [PLACEHOLDER: email address]

## Footer
- © Callum Grey, [PLACEHOLDER: year]
- Links: Security, Colophon, [PLACEHOLDER: GitHub], [PLACEHOLDER: LinkedIn]

## About and Colophon copy (Cycle 02 draft, P01)
This section is draft copy for the About page sections and the Colophon “Figures” paragraph (DESIGN.md §6; cycle-02 brief B).

- **Status:** the owner approves the final wording at Gate B (cycle-02 brief, open item 2).
- **Two kinds of text, rendered differently:**
  - **Method copy** is unwrapped. It describes how *this site* and its figures work, and it is true by construction.
  - **Personal copy** keeps the `[PLACEHOLDER: …]` wrapper. Anything about Callum’s background, experience, employers or views is personal copy.
- **Accuracy:** P04 checks every method sentence against the built site before launch. If the site changes, the sentence changes or goes.
- **Typography:** curly quotes, real ellipses, en dashes in ranges, and a non-breaking space before `u`.

### About: “Approach” (`h2`)
Personal copy, entirely owner-written. Keep the Profile `longIntro` placeholder, rendered as three paragraphs:

> [PLACEHOLDER: How I approach engineering work, in the owner’s words. Paragraph 1 of 3.]
> [PLACEHOLDER: Paragraph 2 of 3.]
> [PLACEHOLDER: Paragraph 3 of 3.]

### About: “Security thinking” (`h2`)
Three paragraphs:
1. **Owner-written:** a short personal opening.
2. **Method:** what this site does.
3. **Owner-written:** a closing that links security to real work.

The middle paragraph claims nothing about Callum, only about the site.

> [PLACEHOLDER: One or two sentences, in the owner’s words, on why security is part of how I build things. No employer, client or incident detail.]
>
> This site tries to practise what it describes. It loads no trackers, analytics or third-party scripts, and its fonts are served from the same place as its pages. The tools run entirely in your browser. Nothing you paste into them is sent or stored, and each tool states its limits. How to report a security problem with the site is on the [Security](/security) page.
>
> [PLACEHOLDER: Optional. One sentence pointing to verified security-relevant work on the Experience page or in Writing, once the owner has confirmed it.]

**Notes for the implementer:**
- **Render the middle paragraph only if every sentence is true of the built site.**
  - If any claim is false, render that paragraph as a `[PLACEHOLDER: …]` until it is fixed.
  - It is false if a third-party script, an analytics beacon or a cross-origin font request ships.
- “Security” links to `/security` with a ≥ 44px hit area (D-029).

### About: “How the figures are made” (`h2`)
Method copy, rendered unwrapped. The brief asks for “three plain sentences: seeded from a name; fixed rules; true readout.” Three sentences are required. The second paragraph is optional: drop it if the column runs long at 360px.

> Each figure on this site is drawn by a small program from the name of the thing it belongs to. The same name always gives the same figure. The route follows fixed rules: it moves on a grid in straight lines and 45-degree cuts, turns by 45 or 90 degrees, keeps clear of the frame and never touches itself. The line under each figure reports what was actually drawn: the name it was drawn from, its number of segments and its length in grid units.
>
> The figures are drawn when the site is built, not in your browser. The figure beside this text was drawn from “callum-grey”.

**Notes for the implementer:**
- The final sentence is true only because the About figure is the canonical `callum-grey` hero (D-024).
- If the generator ever needs a fallback seed (`callum-grey~1`), change the sentence to name the effective seed shown in the readout.

### Colophon: “Figures” (`h3`, within the Colophon text column)
Method copy, rendered unwrapped. It can be more technical than About, because the Colophon is where readers go for the craft detail.

> The figures are generated at build time as inline SVG by a deterministic routine in the site’s source. A figure’s seed is the slug of the page it belongs to. The seed is hashed with FNV-1a over its UTF-16 code units and drives a Mulberry32 pseudo-random generator. That generator plots a route on a lattice of 16 × 9 cells for the home figure and 12 × 8 for the others. Each route must pass ten published rules (DESIGN.md §7.2):
> - it keeps a one-cell margin;
> - it turns only by 45° or 90°;
> - diagonals appear only as single-cell chamfers or one longer cut, each between straight runs;
> - it never touches or crosses itself;
> - it stays within set limits on balance, density and length.
>
> The generator tries up to 400 routes for a seed. If none passes, it tries `seed~1` to `seed~8`, and if all of those fail the build fails rather than publish a figure that breaks the rules. The readout is computed from the finished route, never typed by hand: the seed actually used, the number of segments, and the length in lattice units (a diagonal step counts as √2).

**Notes for the implementer:**
- **Link “ten published rules”** to the DESIGN.md file in the public repository. Use the [PLACEHOLDER: repository URL] until the owner confirms the repository link should appear on the site.
- **Keep the numbers in step with `src/lib/plot.ts`:**
  - 400 attempts, suffixes `~1` to `~8`, and lattices 16 × 9 and 12 × 8.
  - A unit test should fail if those constants change while this text does not, or this paragraph should be generated from the same constants.

## Machine-readable version
P03 may mirror this file as `content/fixture/*.json` or MDX; if so, this Markdown file remains the source of truth and the two must not drift.
