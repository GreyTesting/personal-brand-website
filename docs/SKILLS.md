# Approved skills & tools — provenance

Nothing below is installed. "Reference" means the guidance is summarised in our own words in `docs/DESIGN.md` and `docs/brand/skills-evaluation.md`; no third-party file is vendored. Any install needs a new row with a pinned SHA and P03/P04 sign-off.

| Name | Source | Version / commit | Purpose | Status |
|------|--------|------------------|---------|--------|
| frontend-design (skill) | `anthropics/skills` `skills/frontend-design` | `6e83444ffacecd38b93d1be8381967de84a427f6` (folder last changed `41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f`) | Design principles reference | Adopt partially (reference only). P01 |
| impeccable | `pbakaus/impeccable` | `63469aab280ac4e0829ef97f85f7a224c85569ca` | Craft floor and refusal list reference | Adopt partially (reference only). **CLI, engine binary, hooks and live mode rejected.** P01 |
| Emil Kowalski skills | `emilkowalski/skills` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | Motion and interaction principles | Adopt partially (reference only); scripts rejected. P01 |
| web-design-guidelines | `vercel-labs/agent-skills` `skills/web-design-guidelines` | `5a37a6329fbad3666c3207392a6a7c0110e92efb`; rules snapshot `web-interface-guidelines@434b7f91364665f2f733b310ec54809bf8f37937`, SHA-256 `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234` (checked against the file) | UI review checklist | Adopt (instructions only; vendoring is P03/P04's call). P01 |
| agent-browser | `vercel-labs/agent-browser` | `d4dff9dfdb2656785d3e3ede9ae89f28c06b8c7d` | Browser automation CLI | Rejected for now (global install, postinstall binary download, broad scope). P01 |
