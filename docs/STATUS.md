# Status

**Cycle:** 02 (Core implementation) · **Overall:** On track · **Gate A:** approved, Concept B "Plotted" (D-018) · **Latest report:** [PBW-RPT-002](reports/PBW-RPT-002.md)

| Workstream | Owner | State |
|---|---|---|
| Brand foundation and 3 briefs and rubric | P01 Saffron | Merged to main |
| Platform foundation (PR #1) | P03 Keel → P04 Lantern | **Merged** (e851413), P04 verdict: approve with follow-ups |
| Platform follow-ups (PR #4) and Dependabot policy (PR #5) | P03 Keel | **Merged**, P04 and M00 reviewed |
| Concept A "Margin" | P02 Quill (Claude Code) | **Built** (42e1172), serving at :4201; P04 Ward (Codex) + P01 critique |
| Concept B "Plotted" | P02 Lathe (Codex) | **Built** (3f06f33), serving at :4202; P04 Lantern (Claude) + P01 critique |
| Concept C "Grey Scale" | P02 Sigil (Claude Code) | **Built** (ded74d2), serving at :4203; P04 Ward (Codex) + P01 critique |
| Gate A | Owner | **Approved 2026-12-04**: B "Plotted", Writing, no portrait, `callumgrey.dev` preferred (no purchase) |

The platform smoke tests cap initial JavaScript at 160 KiB gzip per route. The follow-up baseline measured 142,431 bytes on Home, 145,713 on the Base64 encoder and 146,281 on the Token inspector at both test widths.

## Cycle 02 (started 2026-12-04)
| Workstream | Owner | State |
|---|---|---|
| Normative design system plus implementation brief for "Plotted" | P01 Saffron | In progress (`design/cycle-02-system`) |
| Performance (non-blocking bootstrap, compressed preview) and /insights→/writing | P03 Keel | In progress (`chore/cycle-02-platform`) |
| Port the B core: fonts, tokens, figure generator, mark | P02 Lathe | In progress (`feat/plotted-core`) |
| Independent review of each PR | P04 Lantern / M00 | Pending |

Retired after Gate A: Quill (A), Sigil (C) and Ward (P04, Codex). Their branches `proto/concept-a` and `proto/concept-c` are kept locally as reference.
