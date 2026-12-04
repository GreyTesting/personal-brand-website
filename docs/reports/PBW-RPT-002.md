# PBW-RPT-002: Gate A, creative direction

**Overall status:** Awaiting owner decision (Gate A)

**Executive summary**
Three working prototypes were built in parallel, each on its own branch, and each was independently reviewed by a reviewer from the other provider plus the Creative Director.
After reconciliation, **B "Plotted" (74.5) and C "Grey Scale" (72) are a formal tie** under the rubric. A "Margin" scores 56.5. No concept has a blocker.
The platform foundation and its review follow-ups are merged and CI is green. Please choose a direction (B, C, A, or a coherent combination) and answer the four questions below.

## The choice

| | **B "Plotted"** | **C "Grey Scale"** | A "Margin" |
|---|---|---|---|
| Idea | Every project gets its own precise line figure, computed from its name, with truthful readouts | Your initials become the construction system: grey surfaces, monogram-tile markers, one blue accent per page | A book-like reading column with a margin of notes and a portrait |
| Feels like | An engineer's drawing board, dark first | A personal signature, bold and graphic | A refined writer's journal, light first |
| Strongest | The most credible engineering signal; the live token decode on Home shows security skill through behaviour; needs no photo; every new item gets unique artwork automatically | The most personal and ownable identity; the most faithful build to its brief; strong discipline in its rhythm and grid | The best reading typography |
| Weakest | The figures can look random (P01: "lightning bolts") and need tuning to look composed; the motif stops at Home and Projects | The giant mark and black markers compete with the work; dotted placeholder underlines make all text look like links | Reads as a premium blog theme; depends on a portrait; 307 KB of fonts; overflow at 200% text |
| Photography | Not needed | Not needed | Required |

**M00 recommendation: B "Plotted"**, refined. It is the only direction whose signature is engineering evidence rather than decoration. It scales with no extra design work and does not depend on photography. It also leads on accessibility and responsiveness by a small margin. Choose **C** if you want the brand to lead with personal identity over technical credibility. Both can carry a strong cybersecurity association through content and tools (D-010).

**Preview locally** (on this Mac, while the preview servers run): A http://127.0.0.1:4201 · **B http://127.0.0.1:4202** · **C http://127.0.0.1:4203**. Screenshots and the full score table are in [gate-a/summary.md](gate-a/summary.md).

## Owner decisions requested
1. **Direction:** B, C, A, or a combination. A combination goes back to P01 for one unified brief.
2. **Section name:** "Writing" (`/writing`, as prototyped) or "Insights".
3. **Portrait at launch:** yes or no. This only matters for A, or if you want a photo on About.
4. **Domain (no purchase yet):** `callumgrey.dev` (about $8 first year, $12.20 a year after) or `callumgrey.co.uk` / `.uk` (about $5.30 a year), both at-cost through Cloudflare Registrar, which pairs with the recommended Cloudflare Pages hosting. `callumgrey.com` is taken. Prices are as listed on 2026-12-04.

## Completed since PBW-RPT-001
- Brand foundation, briefs and rubric (P01), merged.
- Platform foundation, PR #1: Next.js static export, CI, security headers and tests. Independently reviewed by P04, merged.
- Follow-ups, PR #4: launch guard (the build fails if placeholder text would be indexed), SEO tests, stricter asset checks, the Token inspector and isolated Lighthouse. P04 approved, merged. Dependabot policy, PR #5, merged.
- Three prototypes on `proto/concept-{a,b,c}`, each re-verified by P04 (build, lint, typecheck, unit and end-to-end tests, axe, keyboard, reduced motion, 200% text, Lighthouse, network, CSP and image metadata): all pass, with one lint slip in A's capture script.

## Quality and risks
- **Accessibility:** 0 axe violations on every concept (B: 72 scans).
- **Security:** no third-party requests, CSP matches `main`, `npm audit` is clean, and the Token inspector never sends input anywhere.
- **Performance (open):** all three are slow on simulated mobile (LCP 4.9–5.8 s), mainly because of the shared platform's render-blocking scripts and an uncompressed local server. This is the first Cycle 02 fix.
- **Monogram:** the round-G forms (A3, C2) need a trademark similarity check before anything is final.
- **Usage:** the shared Claude Pro 5-hour limit was hit once, causing about a 2-hour slowdown on the Claude agents.

## Decisions made
D-007 to D-017 and D-101 to D-108 in `docs/DECISIONS.md`. Notable ones: cross-provider review (D-015), Lighthouse kept outside the repo because of its transitive advisories (D-016/D-105), and the launch guard (D-106).

## Next actions (after your decision)
1. P01 writes the final design system for the chosen direction, including the improvements P01 and P04 identified.
2. P03 fixes render-blocking scripts and re-measures on a compressed host.
3. P02 implements Cycle 02 on a fresh branch from `main`. The prototypes stay as reference and are not merged wholesale.

**Review links:** repo https://github.com/GreyTesting/personal-brand-website · the prototype *code* branches stay local until you choose. Note: the brand briefs, monogram sketches and these Gate A screenshots are already in the public repo. They contain only placeholders and your name, but they do show unapproved concepts publicly.

## Owner decision (2026-12-04)
**Gate A approved:** Concept B "Plotted"; the section is named "Writing"; no portrait at launch; `callumgrey.dev` is the preferred domain, for planning only, with no purchase authorised (D-018 to D-021).
