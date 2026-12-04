# Prototype critique rubric (Gate A)

Owners: P01 (Creative Director) and P04 (Independent Quality, Security & Accessibility). This rubric is applied to all three Cycle 01 prototypes (Concept A "Margin", B "Plotted", C "Grey Scale"). Its output is a scored comparison and recommendation for the owner at Gate A. It does not decide anything by itself: **the owner picks the direction.**

## 1. Principles
- **Judge what renders, not what the code says.** Visual criteria are scored from screenshots and the running prototype. Code is read only to explain a finding.
- **Same inputs for every prototype.** Same content fixture, same evidence set, same viewports, same reviewers.
- **Score independently, then reconcile.** P01 and P04 score alone before seeing each other's sheets.
- **Every score cites evidence.** Each score must point to a screenshot filename, a tool output or a URL plus the step taken. A score without evidence is void.
- **Declared bias.** P01 wrote all three briefs, so P01 may favour its own intentions. P04's score is authoritative for Accessibility, Performance and Responsiveness. Where P01 and P04 differ by 2 or more on any criterion, the lower score stands unless the evidence is re-examined together and the change is recorded.

## 2. Evidence set (collected per prototype before scoring)
P02 delivers, and P04 re-captures independently from a clean build of the prototype branch:

| # | Evidence | Detail |
|---|---|---|
| E1 | Screenshots, full page | Home, Projects index, Project detail (`ledger-of-changes`), Token inspector; plus Experience for Concept C. At **360, 768, 1280 and 1600px**, in **light and dark** themes |
| E2 | Reduced-motion capture | Home at 1280px with `prefers-reduced-motion: reduce` emulated, taken at 0ms and 1500ms after load |
| E3 | Motion recording | A short screen recording (or frame sequence) of the authored motion moment at 1280px |
| E4 | Interaction states | Screenshots of `:focus-visible` on nav, a list row, the theme toggle and the tool input; hover on a list row; mobile menu open |
| E5 | Tool states | Token inspector: empty, valid (fixture sample token), invalid |
| E6 | Zoom | Home and Project detail at 360px with 200% text zoom |
| E7 | Automated accessibility | axe results (Playwright) for every implemented page, both themes |
| E8 | Keyboard walk | Written log of a Tab-only pass through Home and the mobile menu: order, visible focus, traps, `Esc` |
| E9 | Performance | Lighthouse (mobile preset) for Home and Project detail: LCP, CLS, TBT, total transfer size, font bytes. Same machine, 3 runs, median reported |
| E10 | Build facts | Commit SHA scored, build and typecheck result, list of added dependencies |

File naming: `{concept}-{page}-{width}-{theme}.png`, for example `b-home-360-dark.png`. Evidence lives under `docs/reports/gate-a/{concept}/`. Screenshots must not contain any real personal data; the fixture guarantees this, so check nothing else leaked in.

## 3. Criteria and scale
Each criterion is scored **1–5**. Whole numbers only. Anchors describe 1, 3 and 5; 2 and 4 sit between.

### 3.1 Originality (weight 20)
*Does it look designed around Callum Grey, unlike any template or famous site?*
- **5:** It has a recognisable signature you could identify from a cropped screenshot of any page. It avoids every default in `docs/DESIGN.md` "Avoid". It is not traceable to Apple, Linear, Vercel or any known site's layout, type or motion.
- **3:** A clear idea, but parts fall back on familiar patterns (generic hero, standard list styling, stock-feeling details). It would still be confused with other well-made sites.
- **1:** Template or "AI-generated" look: card grids, eyebrows, gradient or glow, pill tags, or an evident copy of a reference site.
- Evidence: E1 (the crop test: three random 400×400 crops per prototype, shown unlabelled to the second reviewer, who attributes each to a concept), E3.

### 3.2 Credibility (weight 15)
*Would a hiring manager or senior engineer trust this person within a minute?*
- **5:** Name, role and evidence of work are clear in the first viewport. The tone is calm and specific. The security association comes through **in content and behaviour** (privacy line on tools, precise copy, security policy link), with no visual cliché (D-010). Placeholders are honest and visible.
- **3:** It is credible but slow to orient, or the tone wavers (too playful, too stark, or the security association is invisible or slightly heavy-handed).
- **1:** Confusing, gimmicky or untrustworthy. Invented claims, hacker or cyber tropes, or placeholders disguised as real content. **Any invented fact makes this a 1 automatically.**
- Evidence: E1 (Home 1280 and 360, first viewport), E5, a 10-second test (show Home at 1280px for 10 seconds to someone not on the project if available; record what they recall).

### 3.3 Visual craft (weight 15)
*Is it precisely made?*
- **5:** Type scale, spacing rhythm and alignment are consistent and intentional on every page. Measure is 60–75ch. No orphans or widows in headings at tested widths. States (hover, focus, active, empty, error) are designed, not defaulted. Both themes are equally finished. Browser surfaces (selection, caret, focus ring, scrollbar) are themed.
- **3:** It is solid overall, with a few misalignments, inconsistent spacing, default-looking states or one weaker theme.
- **1:** Visibly unfinished: collisions, inconsistent type, broken states, a theme that is an afterthought.
- Evidence: E1, E4, E5.

### 3.4 Accessibility (weight 15). P04 authoritative.
*Does it meet WCAG 2.2 AA in practice?*
- **5:** axe shows zero serious or critical issues in both themes. The keyboard walk completes with visible focus throughout and a correct mobile-menu focus trap and return. Contrast on the rendered page matches the brief's tokens. Reduced motion is honoured. Touch targets are ≥ 44×44px. Content survives 200% zoom.
- **3:** No critical issues, but one or two serious issues, or minor keyboard or focus problems, that are clearly fixable.
- **1:** Critical failures: keyboard traps, invisible focus, contrast failures on body text, motion that ignores reduced-motion.
- **Gate:** a score of **1 or 2 blocks the concept** from recommendation until fixed and re-scored.
- Evidence: E2, E4, E6, E7, E8.

### 3.5 Responsiveness (weight 10). P04 authoritative.
*Is each viewport designed, not merely reflowed?*
- **5:** At 360, 768, 1280 and 1600px, every page looks deliberately composed. The signature motif survives on mobile (the margin, the figure or the tiles adapt as the brief specifies). No horizontal scroll, clipped text or overlapping elements, including at 200% zoom.
- **3:** Works everywhere, but one breakpoint (often tablet or very wide) feels like a stretched or squashed desktop.
- **1:** Broken layouts, horizontal scroll or lost content at any tested width.
- Evidence: E1 (all widths), E6.

### 3.6 Performance (weight 10). P04 authoritative.
*Is it fast and stable on a mid-range phone?*
Score from E9 medians (Lighthouse mobile preset):

| Score | LCP | CLS | TBT | Page weight (Home) |
|---|---|---|---|---|
| 5 | ≤ 1.8s | ≤ 0.02 | ≤ 100ms | ≤ 250 KB |
| 4 | ≤ 2.2s | ≤ 0.05 | ≤ 150ms | ≤ 400 KB |
| 3 | ≤ 2.5s | ≤ 0.1 | ≤ 200ms | ≤ 600 KB |
| 2 | ≤ 3.5s | ≤ 0.15 | ≤ 400ms | ≤ 900 KB |
| 1 | worse | worse | worse | worse |

The criterion score is the **lowest** band any of the four metrics falls in. Also note: the authored motion holds 60fps in a DevTools performance trace with 4× CPU throttling (if not, subtract 1, to a minimum of 1).

### 3.7 Extensibility (weight 5)
*Will the direction survive real content and growth: more projects, long articles, new tools, the future entrepreneurial work?*
- **5:** The system has clear rules a new page could follow without P01 (tokens, layout grammar, motif rules). It handles the fixture's long title and empty stack gracefully. It is easy to see how 20 projects, a 3,000-word article and a fifth tool would look. Built on P03's platform patterns without forking them.
- **3:** It works for the fixture, but some parts depend on hand-tuning (for example a motif placed by eye), or growth cases are unclear.
- **1:** Only works for exactly this content. The motif or layout breaks with more items or longer text.
- Evidence: E1 (Projects index and Project 3 long title), the brief's layout grammar compared with the implementation, E10 (dependencies added), a short design-engineering read of how tokens and components are structured.

### 3.8 Fidelity to its brief (weight 10)
*Did the prototype implement its own brief, so the concepts are compared fairly?*
- **5:** Every acceptance criterion in the brief is met. Tokens, type, grid, motif, motion and don'ts are as specified, or each deviation is documented with a reason that improves on the brief.
- **3:** Most criteria met; one or two undocumented deviations that change the concept's character.
- **1:** A different concept from the one briefed, or several acceptance criteria unmet.
- Evidence: the brief's section 13 checklist ticked item by item with evidence references.
- Note: a low fidelity score is about the build, not the idea. If a deviation looks better than the brief, record it as a recommendation; it still costs fidelity.

## 4. Scoring
- **Weighted total (out of 100)** = Σ (score ÷ 5 × weight). The weights total 100.
- **Reconciled score per criterion:** the mean of P01 and P04, rounded to the nearest 0.5, except where P04 is authoritative (3.4–3.6: P04's score) or where the two scores are 2+ apart (the lower stands; see section 1).
- **Blockers:**
  - Accessibility ≤ 2.
  - Credibility = 1 (for example invented content).
  - Any security or privacy finding rated high or critical by P04 (such as a tool sending input over the network, or third-party trackers).

  A blocked concept is shown to the owner with its blocker stated, but it is not recommended.
- **Recommendation:** the highest weighted total among unblocked concepts, *unless* it beats the next concept by fewer than 5 points. In that case it is a **tie**: present both, with the trade-off in one paragraph and let the owner choose. Originality breaks reviewer-level ties because individuality is the core requirement.

## 5. Score sheet (one per reviewer per concept)
Copy into `docs/reports/gate-a/{concept}/score-{reviewer}.md`.

```markdown
# Score sheet: Concept {A|B|C} "{name}"
Reviewer: {P01|P04} · Commit scored: {sha} · Date: {YYYY-MM-DD}

| Criterion | Weight | Score (1–5) | Weighted | Evidence | Notes (one or two sentences) |
|---|---|---|---|---|---|
| Originality | 20 | | | | |
| Credibility | 15 | | | | |
| Visual craft | 15 | | | | |
| Accessibility | 15 | | | | |
| Responsiveness | 10 | | | | |
| Performance | 10 | | | | |
| Extensibility | 5 | | | | |
| Fidelity to brief | 10 | | | | |
| **Total** | 100 | | | | |

Blockers: {none | list}
Brief acceptance criteria: {n}/{total} met (checklist below)
- [ ] 1. …

Top three strengths:
1.
Top three fixes (ranked by impact on the Gate A decision):
1.
What I would carry into the chosen direction from this concept, whichever wins:
-
```

## 6. Reconciliation and report
1. Both reviewers submit their sheets for all three concepts.
2. P01 compiles `docs/reports/gate-a/summary.md`: a reconciled score table (concepts as columns), blockers, the recommendation (or tie) and one paragraph per concept. That paragraph is written for the owner in plain language and includes a 1280px Home screenshot and a 360px Home screenshot from each concept, both in their leading theme.
3. Disagreements of 2+ points and how they were settled are listed at the end, unedited.
4. M00 presents the summary to the owner at Gate A. The owner may choose any concept, or a combination. A combination goes back to P01 for a unified brief before Cycle 02.

## 7. What this rubric does not do
- It does not judge real biographical content (there is none yet; Gate B).
- It does not replace P04's full security review of the chosen direction in Cycle 04.
- It does not score aesthetics by personal taste alone. Every score must be traceable to the anchors above and to evidence.
