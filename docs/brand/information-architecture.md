# Information architecture

Owner: P01. Status: proposal. P03 owns how content is stored. This document defines *what* the content is and how people move through it.

## Naming decisions
| Approved page | Proposed label | Why |
|---|---|---|
| Home | **Home** (the monogram links to it; no "Home" text item in the nav) | Conventional; the mark is the home link |
| About | **About** | Clear |
| Experience | **Experience** | Clear; distinct from Projects (roles vs things made) |
| Projects | **Projects** | Clear; "Work" is ambiguous next to Experience |
| Tools | **Tools** | Literal and honest; "Lab" would oversell a few utilities |
| Insights | **Writing** *(proposed rename, owner decision)* | "Insights" sounds like a consultancy blog and promises authority before any exists. "Writing" is plain, personal and scales from short notes to long essays. If the owner prefers to keep "Insights", nothing else changes except the label and the URL. |
| Contact | **Contact** | Clear |

Below, "Writing" is used; read "Insights" if the rename is declined.

## Primary navigation
```
[CG]  About  Experience  Projects  Tools  Writing  Contact      [theme]
```
- Six text items plus the monogram (home) and a theme toggle. No dropdowns.
- Order follows the hiring reader's path: who → track record → evidence → utility → thinking → reach out.
- Current page is indicated by `aria-current="page"` plus a visual state defined by each concept.
- Mobile: monogram + "Menu" button opening a full-screen list (focus trapped, `Esc` closes, focus returns to the button). No hamburger-only icon without a text label.
- Footer repeats the nav, plus: email, `[PLACEHOLDER: verified profile links]`, security policy link (`/security`), colophon (`/colophon`), copyright line.

## Page purposes
| Page | Primary job | Primary reader question | Must contain | Exit paths |
|---|---|---|---|---|
| **Home** | Orient in 10 seconds and prove craft | "Who is this and is it worth my time?" | Name, role line, short intro, 2–3 selected projects, 1 tool, latest writing, contact line | Projects, Experience, Contact |
| **About** | The person behind the work | "What drives them, how do they work?" | Longer intro, principles or approach, `[PLACEHOLDER: portrait]` (concept-dependent), current focus, link to Experience | Experience, Contact |
| **Experience** | Verifiable track record | "Where have they worked and on what?" | Reverse-chronological roles, optional education and certifications (owner-approved only), downloadable CV only if owner approves | Projects, Contact |
| **Projects** (index) | Evidence of building | "What have they made?" | List of projects with year, one-line summary, role, type. Filterable by type only if more than 8 exist | Project detail |
| **Project detail** | Show reasoning, not just results | "How do they think?" | Summary, context, constraints, approach, outcome (verified only), stack, links, next/previous project | Next project, Projects, Contact |
| **Tools** (index) | Useful utilities that run client-side | "Can I use something here?" | Tool list with a one-line purpose and a privacy note | Tool page |
| **Tool page** | Do one job well | "Does it work, and is my data safe?" | The tool, usage notes, privacy statement ("runs entirely in your browser"), limitations, source link | Other tools, related writing |
| **Writing** (index) | Thinking in public | "What do they know and how do they reason?" | Reverse-chronological list: title, date, short dek, reading time | Article |
| **Article** | Long-form reading | — | Title, dek, date, updated date, body, optional footnotes and sidenotes, related project or tool | Next article, Writing |
| **Contact** | One calm, clear route | "How do I reach them?" | Email (obfuscated against scraping but readable by assistive tech), `[PLACEHOLDER: preferred topics]`, response expectation, profile links. No form in v1 (no backend; avoids a spam surface) | — |
| `/security` | Credibility through practice | — | Responsible disclosure note, mirrors `SECURITY.md`, link to `/.well-known/security.txt` | — |
| `/colophon` | Craft signal | — | Fonts and licences, stack, hosting, privacy stance (no trackers) | — |
| 404 | Recover | — | Plain message, search-free links to main sections | Home |

## URL scheme
Lowercase, hyphenated, no trailing slash, no dates in URLs, no file extensions. Slugs are stable forever once published; renames get permanent redirects.
```
/                       Home
/about
/experience
/projects               index
/projects/{slug}        detail
/tools                  index
/tools/{slug}           tool
/writing                index        (/insights → 308 → /writing if renamed)
/writing/{slug}         article
/contact
/security
/colophon
/feed.xml               Writing feed (Atom)
/.well-known/security.txt
```
Anchors inside long pages use heading slugs (`/experience#{role-slug}`).

## Content models
Field types are indicative; P03 decides the storage format (e.g. MDX with typed frontmatter). Every model carries `placeholder: boolean` (required, defaults to `true` until the owner verifies it) and `status: draft | published`. Items with `placeholder: true` must render a visible placeholder marker in all prototypes.

### Project
| Field | Type | Req. | Notes |
|---|---|---|---|
| `slug` | string | ✓ | URL-stable |
| `title` | string | ✓ | ≤ 60 chars |
| `summary` | string | ✓ | One sentence, ≤ 140 chars, used in lists and meta description |
| `year` | number or `{start,end}` | ✓ | |
| `role` | string | ✓ | e.g. "Sole engineer", "Lead" (verified only) |
| `type` | enum `software \| system \| tool \| research \| writing \| other` | ✓ | Drives optional filtering |
| `context` | rich text | ✓ | The problem and why it mattered |
| `constraints` | rich text | | The honest limits |
| `approach` | rich text | ✓ | Decisions and trade-offs |
| `outcome` | rich text | | **Verified facts only**; omit rather than estimate |
| `stack` | string[] | | Plain list, rendered as text, not pills |
| `links` | `{label, href, kind: repo\|live\|writeup}`[] | | |
| `media` | `{src, alt, width, height, caption}`[] | | Explicit dimensions required |
| `figure` | `{seed: string}` | | Concept B: seed for the generative figure (defaults to `slug`) |
| `confidential` | boolean | ✓ | If true, render no employer or customer specifics (AGENTS rule 3) |
| `featured` | number or null | | Home ordering; null = not featured |
| `related` | slug[] | | Writing or tools |
| `placeholder`, `status` | | ✓ | |

### Tool
| Field | Type | Req. | Notes |
|---|---|---|---|
| `slug`, `title` | string | ✓ | |
| `purpose` | string | ✓ | One sentence |
| `category` | enum `encode \| inspect \| generate \| convert \| other` | ✓ | |
| `runtime` | literal `client` | ✓ | Only client-side tools are allowed (AGENTS rule 4); anything else needs approval |
| `inputs` | `{name, type, label, validation}`[] | ✓ | Every input validated; size limits stated |
| `privacy` | string | ✓ | Rendered verbatim, e.g. "Runs entirely in your browser. Nothing is sent or stored." |
| `limitations` | string | ✓ | |
| `component` | module reference | ✓ | Lazy-loaded, isolated |
| `source` | URL | | Link to the code |
| `version`, `updated` | string, date | ✓ | |
| `placeholder`, `status` | | ✓ | |

### Article (Writing / Insights)
| Field | Type | Req. | Notes |
|---|---|---|---|
| `slug`, `title` | string | ✓ | |
| `dek` | string | ✓ | One- or two-sentence standfirst |
| `published`, `updated` | date | ✓ / | |
| `body` | MDX | ✓ | Supports footnotes, sidenotes, code blocks, figures |
| `topics` | string[] | | Rendered as plain text, max 3, not pills |
| `readingMinutes` | number | | Computed |
| `related` | slug[] | | Projects or tools |
| `canonical` | URL | | If cross-posted |
| `placeholder`, `status` | | ✓ | |

### Experience entry
| Field | Type | Req. | Notes |
|---|---|---|---|
| `id` | string | ✓ | Anchor slug |
| `organisation` | string | ✓ | Owner-approved for publication; may be generic ("A UK financial services firm") |
| `title` | string | ✓ | |
| `start`, `end` | `YYYY-MM` or `present` | ✓ | |
| `location` | string | | Optional, city or "Remote" |
| `summary` | string | ✓ | One or two sentences |
| `highlights` | string[] | | Verified only; no internal systems or customer details |
| `skills` | string[] | | Plain text |
| `kind` | enum `role \| education \| certification \| volunteering` | ✓ | |
| `placeholder` | boolean | ✓ | |

### Site and profile (singleton)
`name` ("Callum Grey", verified), `roleLine`, `intro`, `longIntro`, `portrait` (`{src, alt, width, height}` or null), `email`, `profiles` (`{label, href}`[]), `location` (optional, owner decision), `availability` (optional string), `placeholder` flags per field.

## Cross-linking rules
- Each project links to related writing and tools, and vice versa.
- Experience entries may link to projects (only where not confidential).
- Every page ends with one clear next step (not a CTA banner): usually the next item in sequence or Contact.

## SEO and metadata baseline (for P03)
Unique `<title>` ("{Page} · Callum Grey" is the only place a middle dot is used: in the document title), meta description from `summary`/`dek`, Open Graph image per concept (monogram-based, generated at build), `Person` JSON-LD with only verified fields, sitemap, Atom feed, canonical URLs.
