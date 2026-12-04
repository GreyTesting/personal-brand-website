# PBW-RPT-001: Cycle 00 bootstrap underway

**Overall status:** On track (one owner confirmation needed, not blocking)

**Executive summary**
The repository, shared agent instructions, security policy and documentation baseline are set up locally on `main`.
Two agents are working in parallel on isolated git-worktree floors: Platform Architect (Codex) and Creative Director (Claude Code).
Personal-name domain availability has been checked: `callumgrey.com` is taken, while `.dev`, `.co.uk` and `.uk` appear free.
The public GitHub repo is held until the owner confirms which GitHub account to use.

**Completed**
- Repo initialised (`main`, commit `d080616`): AGENTS.md, CLAUDE.md, README, SECURITY.md, `.gitignore`, docs/*.
- Commit identity uses a GitHub noreply address, so the personal email stays out of public history (D-001).
- Private owner folder created outside the repo with owner-only permissions (D-002).
- Maestri: 4 role presets (P01–P04), floors `Platform` and `Brand` created, 2 agents recruited.
- Domain check (registry RDAP lookups, 2026-12-04; availability is indicative until checked at a registrar):

| Domain | Result |
|---|---|
| callumgrey.com | Registered by someone else |
| callumgrey.dev / .co.uk / .uk | No registration found |
| callum-grey.com | No registration found |
| cgrey.com | Registered by someone else |

**In progress**
| Task | Agent | Status |
|---|---|---|
| Architecture ADR, Next.js vs Astro, scaffold, content and tools platform, SEO, headers, tests, CI, hosting evaluation | P03 Keel (Codex), floor Platform | Working |
| Design skills vetting, positioning, information architecture, shared content fixture, monogram SVGs, 3 prototype briefs | P01 Saffron (Claude Code), floor Brand | Working |

**Quality and verification**
- No code yet, so nothing to verify. The quality gates will be defined and proven by P03's foundation (build, lint, typecheck, unit, Playwright + axe, audit, secret scan).

**Decisions made**
- D-001 to D-006 in `docs/DECISIONS.md`. Most notably: no licence is granted yet (D-003), and agents are briefed through task files (D-005).

**Blockers and owner actions**
1. **Confirm the GitHub account.** The CLI is signed in as `GreyTesting` (0 public repos). Is this the intended personal account? If not, run `! gh auth login` with the right account. Work continues locally meanwhile.
2. **Domain preference (no purchase yet).** Leading candidates are `callumgrey.dev` and `callumgrey.co.uk`. Renewal prices will be confirmed against the recommended registrar before any approval request.

**Next actions**
1. Land the platform foundation and brand briefs after independent review.
2. Create three prototype floors (A/B/C) and recruit three independent prototype builders.
3. Run a P04 cross-provider critique and present the Gate A creative selection report.

**Review links**
- Local repo: `~/personal-brand-website` (branch `main`); floors `chore/platform-foundation`, `design/brand-foundation`.
- GitHub and previews: pending account confirmation.

## Update (2026-12-04): GitHub published
- The owner confirmed the `GreyTesting` account. Repo: https://github.com/GreyTesting/personal-brand-website (public). A pre-publication scan of all history found no secrets, PII or private paths; every author email is noreply.
- Enabled: secret scanning with push protection, Dependabot alerts and security updates, private vulnerability reporting, and `main` protection (no force-push, no deletion).
- Pending: required CI status checks on `main`, once P03's workflow exists.
