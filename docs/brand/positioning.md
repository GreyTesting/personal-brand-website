# Brand positioning

Owner: P01. Status: proposal for Gate A. Nothing here is a biographical claim. Anything that would need the owner's facts is marked `[PLACEHOLDER: …]`.

## The brand in one line
**Callum Grey builds things carefully: software, systems and tools made with an engineer's precision and a security mind's sense of what could go wrong.**

This is a positioning statement for the team, not public copy. Public copy comes from the owner (Gate B).

## What the brand stands on
Three approved facts from `docs/PROJECT.md`, and nothing more:
1. **Technology professional:** credible, working, current.
2. **Engineer:** builds things that hold up, explains how they work.
3. **Creator:** makes and publishes in public (projects, tools, writing).

Plus one strong association: **security**. Per decision D-010, it is **present and explicit in content**: About (approach and focus), Experience (security-relevant work, where verified) and Tools (privacy-respecting, client-side utilities with stated limits). It is **never a visual cliché**. It is the quality of thinking a security-minded engineer brings: care, threat-awareness and clear reasoning about trust. It is stated plainly in words and never shown as imagery.

## Audience (in priority order)
| Audience | What they need in under a minute | What earns their trust |
|---|---|---|
| **Hiring managers, recruiters and senior peers** | Who is this, what do they do, how good is it, how to reach them | Concrete work, clear writing, a verifiable trail (Experience, Projects) |
| **Engineers and practitioners** (future audience) | Something useful: a tool, a write-up, a technique | Tools that work in the browser, honest write-ups with trade-offs |
| **Future collaborators, clients, partners** (later entrepreneurial work) | Judgement and taste; whether to start a conversation | Coherence of the whole site; a calm, specific contact route |

The site must serve the first group immediately and grow into the second and third without a redesign.

## Positioning
- **Category we're in:** an engineer's personal site. Portfolio, writing and small tools.
- **Frame of reference we reject:** the template portfolio (hero, skill bars, card grid of projects, testimonial carousel) and the "hacker" aesthetic (dark terminal, green text, padlocks, binary rain).
- **Point of difference:** *made, not assembled.* The site itself is evidence. A bespoke monogram, a typographic system with a point of view, tools that really run, and writing that explains reasoning. Precision and restraint signal the security mindset better than any shield icon.
- **Reasons to believe (to be supplied by the owner):** `[PLACEHOLDER: verified roles]`, `[PLACEHOLDER: verified projects]`, `[PLACEHOLDER: published writing]`, `[PLACEHOLDER: certifications, only if the owner wants them shown]`.

## Brand attributes
| We are | So we… | We are not | So we never… |
|---|---|---|---|
| **Precise** | measure, align, name things exactly | Clinical | strip out warmth and a human voice |
| **Calm** | use space, quiet colour, few elements | Bland | default to the template look |
| **Candid** | state trade-offs and limitations | Self-promotional | use superlatives, invented metrics, "passionate about" |
| **Crafted** | care about details nobody asked for | Showy | add motion or effects without purpose |
| **Security-literate** | think about trust, data and failure modes | Alarmist or edgy | use hacker tropes, threat theatre, padlocks |

## Voice and tone
**Voice (constant):** first person, plain British English, short declarative sentences, specific nouns, active verbs. Writes like an engineer explaining a decision to a respected colleague.

**Tone (varies by page):**
| Context | Tone | Example register (illustrative, not copy) |
|---|---|---|
| Home intro | Direct, confident, brief | "I build [PLACEHOLDER: what]." |
| Project write-ups | Explanatory, candid about constraints | "The constraint was X, so I chose Y over Z." |
| Writing | Curious, rigorous | A question, then the reasoning |
| Tools | Functional, exact | "Paste a value. Nothing leaves your browser." |
| Errors and empty states | Helpful, unapologetic | "That isn't valid base64. Check for missing padding." |
| Contact | Warm, low-pressure | "Email is the best way to reach me." |

**Writing rules:**
- Sentence case for headings, navigation and buttons. No all-caps labels.
- No hype words (*passionate, ninja, rockstar, cutting-edge, world-class, revolutionary, leverage, synergy*).
- No stats or claims the owner hasn't verified. Placeholders stay visible as `[PLACEHOLDER: …]`.
- Buttons say what happens ("Copy result", "Send email"), never "Submit" or "Learn more".
- Security vocabulary is used precisely or not at all (no "military-grade", "unhackable", "bulletproof").

## Visual identity guardrails (all concepts)
- **The name carries the brand.** "Callum Grey" and the CG monogram are the primary marks. "Grey" is a gift: a calibrated neutral system is a legitimate, ownable foundation.
- **Security is shown through behaviour, not pictures:** privacy-respecting tools (client-side, no trackers), a visible security policy, careful forms, exact copy. Never shields, locks, keys, hooded figures, matrix code or network-node imagery.
- **Influences, as principles only:** Apple for editorial pacing and restraint, Linear for interaction craft and consistent states, Vercel for technical clarity. We copy no layouts, typefaces, colours, glyphs or motion signatures from them.

## What the brand is not
- Not a startup landing page (no hero CTA stack, logo walls, pricing-style sections).
- Not a résumé PDF rendered as HTML.
- Not a dashboard (no stat tiles, sparklines or progress rings).
- Not a "cyber" brand (no neon, terminal cosplay or threat-map imagery).
- Not an AI-template site (no bento grids, gradient blobs, glassmorphism, emoji icons, pill tags).
- Not anonymous: it is unmistakably one person's site, without inventing that person's story.

## Open questions for the owner
1. The one-line role description you're comfortable publishing: `[PLACEHOLDER: role line]`.
2. ~~How visible should the security association be?~~ Resolved by D-010: explicit in content, never a visual cliché.
3. Should a photograph of you appear at launch (Concept A depends on it; B and C do not)?
4. Is "Writing" acceptable in place of "Insights" (see `information-architecture.md`)? Prototypes use "Writing" at `/writing`; the owner confirms at Gate A.
5. Future entrepreneurial work: should the site leave room for a "Studio"/"Services" page later? It is not in current scope.
