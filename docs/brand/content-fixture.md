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

## Machine-readable version
P03 may mirror this file as `content/fixture/*.json` or MDX; if so, this Markdown file remains the source of truth and the two must not drift.
