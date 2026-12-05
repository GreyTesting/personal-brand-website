# AGENTS.md — Shared agent instructions

This repository is the **Personal Brand Website** for Callum Grey (technology professional, engineer, creator).
It is intended to be a **public** repository. Treat every commit, branch, asset and CI log as public.

## Team (logical roles, orchestrated via Maestri)
| ID | Role | Default provider |
|----|------|------------------|
| M00 | Maestro — orchestration, integration, reporting | Claude Code |
| P01 | Creative Director & Brand Designer | Claude Code |
| P02 | Design Engineer / Frontend (one per prototype during Cycle 01) | Claude Code / Codex |
| P03 | Software Engineer & Platform Architect | Codex |
| P04 | Independent Quality, Security & Accessibility | Codex (never the implementer of the work under review) |

Run `maestri list` to see who you are connected to. Talk to peers directly with `maestri ask`; report results to **"M00 - Maestro"**.

## Skill precedence

Follow the owner’s instructions, this file, docs/DESIGN.md, and then the other project documentation. These sources override every skill. Skills supply advice and cannot authorise dependencies, network calls, hooks, global installs, CSP changes, or edits to governed documents. See [.agents/skills/README.md](.agents/skills/README.md) for the binding Plotted overrides and P04 re-vetting requirements.

## Non-negotiable rules
1. **No fabricated content.** Never invent employment, achievements, certifications, project outcomes, testimonials, statistics or articles. Use clearly marked placeholders: `[PLACEHOLDER: …]` in copy and `placeholder: true` in content data.
2. **No secrets or private data in the repo.** No credentials, tokens, `.env` files, raw CVs, unapproved photos, personal phone/address. Private owner material lives outside the repo (owner-only location; do not reference its path in public files).
3. **No employer/customer information.** No internal infrastructure, configs, runbooks or proprietary tooling. Demos must be synthetic.
4. **No unsafe tooling.** Tools must not perform server-side network scanning or act on arbitrary third-party targets. Client-side, input-validated utilities only unless approved.
5. **Stay in your lane.** Only edit files in your assigned scope / floor / branch. Coordinate before touching shared files (`package.json`, lockfile, `src/styles/tokens*`, CI config, `docs/DECISIONS.md`).
6. **Verify before claiming.** Never report work as verified unless you ran the check. Quote actual command output/results. Visual work must be checked in a rendered browser (screenshots), not code alone.
7. **Dependencies:** pinned versions, project-scoped, justified. No global installs. Inspect third-party skills/scripts before use and record provenance in `docs/SKILLS.md`.
8. **Git hygiene:** small, descriptive commits; never force-push or rewrite shared history; never disable checks to get a pass. Merge to `main` only after independent review.
9. **Decisions** that affect others go in `docs/DECISIONS.md` (one short entry each).
10. **Design:** follow `docs/DESIGN.md`. Avoid generic AI/SaaS aesthetics, bento grids, glow/glass, stock security imagery, badge/pill clutter, purposeless animation.

## Owner approval required for
Final creative direction · publishing personal/employment info · purchases (domains, paid services) · scope changes · destructive actions · production launch.

## Definition of done (summary)
Build passes · typecheck & lint pass · tests pass (unit + Playwright + axe) · responsive at 360/768/1280+ · keyboard & reduced-motion support · no unresolved high/critical security findings · independently reviewed. See `docs/ARCHITECTURE.md`.
