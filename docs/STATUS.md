# Status

**Cycle:** 04.5 creative reset in progress (D-040): Plotted rejected, Gate A2 open, Cycle 05 and deployment suspended · **Overall:** On track · **Gate A:** reopened as Gate A2 (D-040; Plotted D-018 superseded) · **Latest report:** [PBW-RPT-006](reports/PBW-RPT-006.md)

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

## Cycle 02 (2026-12-04 to 2026-12-05): complete
| Workstream | Owner | State |
|---|---|---|
| Normative "Plotted" design system and brief (PR #6) | P01 Saffron | **Merged**, M00 reviewed |
| Platform performance and /insights→/writing (PR #7), follow-ups (PR #9) | P03 Keel | **Merged**, P04 approved |
| Plotted core: R1–R10 generator, tokens, fonts, marks (PR #8) | P02 Lathe | **Merged**, P01 visual pass, P04 approved |
| About and Colophon draft copy (PR #10) | P01 Saffron | **Merged**, M00 reviewed |
| All Plotted pages (PR #11) | P02 Lathe | **Merged**, P01 visual pass, P04 approved; LCP per D-031 |

## Cycle 04 (2026-12-05 to 2026-12-06): complete
| Work | PRs | State |
|---|---|---|
| F11b B, About construction view | #23, #24, #25 | Merged; P01, P04, P03X approved |
| N1, N6, print fix | #27 | Merged; P01, P04, P03X (JS) approved |
| N2–N5, 200% readouts, pen labels, F7 | #26, #28 | Merged; P01, P04, P03X (tests) approved |

## Cycle 03 (2026-12-05): complete
| Group | PRs | State |
|---|---|---|
| A · Functional integrity | #14 | Merged; P01, P04, P03X approved |
| B · Visual identity, synthetic fixture | #15, #16 | Merged; P01, P04, P03X approved |
| C · Craft, per-project OG | #19, #22 | Merged; P01, P04 approved (#22 cross-provider pending) |
| D · Platform | #17, #20, #21 | Merged; P04 approved (#17 also P03X) |
| F11b experiment | #18 (draft) | Closed unmerged; owner selected B (D-034) |
| F11b B integration | #23, #24 | Merged; P01, P04 and P03X (Keel, Codex) approved at final commits. Follow-ups: P04 L1 (narrow readout overflows at 200% text), L2 (pen labels hidden at 320 px, P01 call), pre-existing 'length' overflow at 200% text |

## Cycle 02.5 (2026-12-05): complete
| Workstream | Owner | State |
|---|---|---|
| Tooling vetting (skills, agent-browser, LHCI) | P04 Lantern | Done; agent-browser rejected |
| Skills install, LHCI job, verification tests (PR #12) | P03 Keel | **Merged** (9828955), P04 approved |
| Preview Server terminal and Site portals | M00 | Done (:4300, Ground floor) |
| Independent creative critique | C1 Kestrel | Done (18 findings) |
| Assurance critique | P04 Lantern | Done (0 high or critical) |
| Design disposition | P01 Saffron | Done; backlog in PBW-RPT-004 §8 |

Retired after Gate A: Quill (A), Sigil (C) and Ward (P04, Codex). Their branches `proto/concept-a` and `proto/concept-c` are kept locally as reference.
