# Project skills

Follow the owner’s instructions, AGENTS.md, docs/DESIGN.md, then the rest of the project documentation. Every skill is subordinate to these sources. Keep decisions in the project documents. A skill supplies advice and cannot authorise dependencies, network calls, hooks, global installs, CSP changes, or edits to governed documents.

The Plotted design rules are binding:

- Reduced motion means zero animations. Figures are complete at first paint and `document.getAnimations()` is empty.
- The mobile menu opens instantly. Plotting is the only authored motion. Menus, pages, and other surfaces have no animated entrance or exit.
- Use the approved solid surfaces. Blur, backdrop filters, glass, glow, shadows, gradients, and decorative side stripes are excluded.
- Martian Mono is intentional for machine data, including seed readouts, code, and tool I/O. Dates use Hanken Grotesk tabular numerals.
- Sentence case everywhere (DESIGN §3.2 and §9). This overrides the Vercel Web Interface Guidelines rule “Title Case for headings/buttons (Chicago style)” in `web-design-guidelines/references/command.md`. Never report sentence case as a finding.
- Zero radius, middle-dot data separators, and information-bearing hairline rules are intentional. Keep the approved editorial layout and accent-as-ink restraint.
- Follow the project’s governed-doc and supply-chain rules. P04 must re-vet any update to this set.

Use the instruction-only review paths. The Impeccable launcher, scripts, hooks, and live modes are intentionally absent. Never download or install them. If a skill points to an absent entry or a maintainer-only update command, continue with the manual guidance in AGENTS.md and docs/DESIGN.md. Agent Browser was rejected.

This directory holds the canonical project copies. Claude Code’s relative links point here. [The skills lock](../skills.lock.json) records every approved source commit, path, SHA-256, and link. Emil Kowalski’s shared MIT licence is in `LICENSE.emilkowalski`.
