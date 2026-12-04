# Decisions

| # | Date | Decision | Rationale | By |
|---|------|----------|-----------|----|
| D-001 | 2026-12-04 | Repo-local commit identity uses the GitHub noreply address | Keeps the owner's personal email out of public git history | M00 |
| D-002 | 2026-12-04 | Private owner material is kept outside the repo in an owner-only (0700) local folder | The brief requires an access-controlled private location; `.gitignore` alone is not enough | M00 |
| D-003 | 2026-12-04 | No licence is granted yet; all rights reserved by default | Licensing is an owner decision. Branding and content are kept separate from code | M00 |
| D-004 | 2026-12-04 | Public repo is `GreyTesting/personal-brand-website` | The owner confirmed `GreyTesting` is the correct account (2026-12-04); a pre-publication secret and PII scan of history was clean | Owner + M00 |
| D-005 | 2026-12-04 | Agents brief through a gitignored task file plus a one-line `maestri ask` | Long multi-line `ask --batch` payloads were not delivered to freshly booted terminals | M00 |
| D-006 | 2026-12-04 | P03 Platform (Codex, "Keel") and P01 Brand (Claude Code, "Saffron") work on separate git-worktree floors | Concurrent work without shared-checkout staging races; cross-provider diversity | M00 |
| D-007 | 2026-12-04 | `docs/brand/content-fixture.md` is the single source of comparison content for all prototypes | Fair concept comparison; no fabricated content | P01 + M00 |
| D-008 | 2026-12-04 | No contact form in v1; contact uses owner-approved links only | Minimal data collection; no backend or abuse surface | P01 + M00 |
| D-009 | 2026-12-04 | Prototypes label the articles section "Writing" (`/writing`); final naming is confirmed at Gate A | P01's IA recommendation; the brief allows naming improvements | M00 (owner may override) |
| D-010 | 2026-12-04 | Security association: present and explicit in content (About, Experience, Tools), never as visual cliché | Reconciles "strong but sophisticated" from the brief with P01's "quiet undertone" | M00 (Gate A input) |
| D-011 | 2026-12-04 | Design skills: guidance is referenced, nothing installed; impeccable/agent-browser executables rejected | Supply-chain risk (native binaries, hooks, postinstall downloads); see docs/brand/skills-evaluation.md | P01 + M00 |
| D-012 | 2026-12-04 | Prototype floors branch from the platform branch (5ec86e7) before PR #1 merges | Avoids serialising Cycle 01 behind review; review fixes are merged into the prototypes if needed | M00 |
| D-013 | 2026-12-04 | Cross-provider assignment: A Quill (Claude), B Lathe (Codex), C Sigil (Claude); P04 Lantern (Claude) reviews Codex-built platform | Model diversity in creative output and independent review | M00 |
| D-014 | 2026-12-04 | All prototypes ship the fixture's client-side Token inspector (decode only) alongside the platform's encoder | Fair comparison; the fixture and briefs specify it; the platform adopts it after Gate A | M00 |
| D-015 | 2026-12-04 | Gate A reviewers are cross-provider: Codex (Ward) assesses the Claude-built A and C; Claude (Lantern) assesses the Codex-built B; P01 scores all three independently | No model grades its own provider's work | M00 |
| D-016 | 2026-12-04 | Lighthouse runs as an exact 12.8.2 binary outside the repo, never as a project dependency | 12.8.2 pulls in 10 high and 20 moderate transitive advisories; the audit gate is not weakened for a measurement tool | M00 |
| D-017 | 2026-12-04 | Prototype branches carry exact gitleaks fingerprints for the synthetic sample JWT | Same verified fixture as D-104; the scan stays fully enabled | M00 |
| D-101 | 2026-12-04 | Use Next.js App Router with static export | Shares the sibling platform's React and App Router conventions and exports portable files | P03 |
| D-102 | 2026-12-04 | Use typed local content and a browser-only tool registry | Keeps publishing and interactive tools within a static build | P03 |
| D-103 | 2026-12-04 | Recommend Cloudflare Pages for the static export | Supports previews, HTTPS and static security headers without a paid plan | P03 |
| D-104 | 2026-12-04 | Ignore one Gitleaks fingerprint for an unsigned synthetic JWT in brand fixture history | P03 and M00 verified the synthetic claims, algorithm and empty signature. The history scan stays enabled for all other findings | P03 + M00 |
| D-105 | 2026-12-04 | Run Lighthouse 12.8.2 from an isolated external scratch install | Its transitive tree has high-severity advisories. Keep measurement tooling outside the shipped project and its CI dependency set | M00 + P03 |
| D-106 | 2026-12-04 | Block indexable exports containing placeholder copy or indexable flagged entries | Prevent accidental indexing until approved content is ready | P03 |
| D-107 | 2026-12-04 | Cap initial route JavaScript at 160 KiB gzipped in Chromium | Measured upper baseline is about 143 KiB including the lazy Token inspector | P03 |
| D-108 | 2026-12-04 | Keep `@types/node` on 22, review TypeScript majors separately, and group npm development minor and patch updates | Match the Node 22 CI runtime, evaluate compiler migrations deliberately, and reduce routine update PRs | P03 |
| D-018 | 2026-12-04 | **Gate A: creative direction is Concept B "Plotted"** | Owner decision after a reconciled B/C tie; M00 recommended B (engineering evidence as signature, no photo dependency, scales automatically) | Owner |
| D-019 | 2026-12-04 | The articles section is "Writing" at `/writing` (replaces `/insights`) | Owner decision at Gate A | Owner |
| D-020 | 2026-12-04 | No portrait photograph at launch | Owner decision at Gate A; B needs no photography | Owner |
| D-021 | 2026-12-04 | Preferred domain `callumgrey.dev`, **for planning only; no purchase authorised** | Owner preference; any purchase needs separate explicit approval | Owner |
| D-022 | 2026-12-04 | `docs/DESIGN.md` is the normative "Plotted" design system and overrides the Concept B brief where they differ | One source of truth for Cycle 02 implementation and review | P01 |
| D-023 | 2026-12-04 | Figures follow route grammar R1–R10 (DESIGN.md §7.2), which replaces the free random walk. Collinear steps merge into one segment. The build fails if no valid route exists. The readout shows the effective seed | Prototype figures read as random "lightning bolts". The rules are testable; a reference passed 2,006 of 2,006 seeds | P01 |
| D-024 | 2026-12-04 | One canonical figure per seed and kind. Figures scale with their box and are never re-plotted per viewport | The same item must look the same on every device. The prototype re-plotted at mobile | P01 |
| D-025 | 2026-12-04 | Figure placement: Home, Projects, Project detail, Tools index, About (owner figure), Experience (sequence figure), article end. None on tool pages, the Writing index, Contact, Security or Colophon | The motif appears where it carries meaning; tool pages stay in operate mode | P01 |
| D-026 | 2026-12-04 | Monospace only for machine data (seeds, measurements, code, tool input and output). Dates use Hanken Grotesk tabular numerals | Mono dates were heavy (P04) and drift toward a "technical costume" | P01 |
| D-027 | 2026-12-04 | Marks: B3 header, B1 favicon with a baked-in graphite background, B1 footer sign-off. A trademark similarity check is owed before public launch | B1 is the most legible at 16px. A baked-in background avoids invisible favicons on dark tab strips. Originality is not yet checked against registered marks | P01 (check: owner/M00) |
| D-028 | 2026-12-04 | The project detail fact sheet sits in a margin column aligned to the title baseline on desktop (carried over from Concept A) | Faster scanning of facts while keeping the body measure | P01 |
| D-029 | 2026-12-04 | Every interactive element has a hit area of at least 44×44 CSS px at all widths | Stricter than WCAG 2.5.8. It fixes the breadcrumb and footer target findings (P04 L1) | P01 |
| D-030 | 2026-12-04 | Each diagonal run in a Plotted figure is preceded and followed by an orthogonal run (DESIGN.md §7.2, R2) | P01 visual review identified peaks, V-notches and arrowheads at diagonal-to-diagonal joins | P01 + M00 |
