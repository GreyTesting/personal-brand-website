# Decisions

| # | Date | Decision | Rationale | By |
|---|------|----------|-----------|----|
| D-001 | 2026-12-04 | Repo-local commit identity uses the GitHub noreply address | Keeps the owner's personal email out of public git history | M00 |
| D-002 | 2026-12-04 | Private owner material is kept outside the repo in an owner-only (0700) local folder | The brief requires an access-controlled private location; `.gitignore` alone is not enough | M00 |
| D-003 | 2026-12-04 | No licence is granted yet; all rights reserved by default | Licensing is an owner decision. Branding and content are kept separate from code | M00 |
| D-004 | 2026-12-04 | Public repo is `GreyTesting/personal-brand-website` | The owner confirmed `GreyTesting` is the correct account (2026-12-04); a pre-publication secret and PII scan of history was clean | Owner + M00 |
| D-005 | 2026-12-04 | Agents brief through a gitignored task file plus a one-line `maestri ask` | Long multi-line `ask --batch` payloads were not delivered to freshly booted terminals | M00 |
| D-006 | 2026-12-04 | P03 Platform (Codex, "Keel") and P01 Brand (Claude Code, "Saffron") work on separate git-worktree floors | Concurrent work without shared-checkout staging races; cross-provider diversity | M00 |
