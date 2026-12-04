# Decisions

| # | Date | Decision | Rationale | By |
|---|------|----------|-----------|----|
| D-001 | 2026-12-04 | Repo-local commit identity uses the GitHub noreply address | Keeps the owner's personal email out of public git history | M00 |
| D-002 | 2026-12-04 | Private owner material is kept outside the repo in an owner-only (0700) local folder | The brief requires an access-controlled private location; `.gitignore` alone is not enough | M00 |
| D-003 | 2026-12-04 | No licence is granted yet; all rights reserved by default | Licensing is an owner decision. Branding and content are kept separate from code | M00 |
| D-004 | 2026-12-04 | Public GitHub repo creation waits for owner confirmation of the account | The authenticated account is `GreyTesting`, which may not be the intended personal account | M00 |
| D-101 | 2026-12-04 | Use Next.js App Router with static export | Shares the sibling platform's React and App Router conventions and exports portable files | P03 |
| D-102 | 2026-12-04 | Use typed local content and a browser-only tool registry | Keeps publishing and interactive tools within a static build | P03 |
| D-103 | 2026-12-04 | Recommend Cloudflare Pages for the static export | Supports previews, HTTPS and static security headers without a paid plan | P03 |
| D-104 | 2026-12-04 | Ignore one Gitleaks fingerprint for an unsigned synthetic JWT in brand fixture history | P03 and M00 verified the synthetic claims, algorithm and empty signature. The history scan stays enabled for all other findings | P03 + M00 |
