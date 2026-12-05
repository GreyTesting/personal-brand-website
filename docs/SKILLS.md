# Approved skills & tools — provenance

Nothing below is installed. "Reference" means the guidance is summarised in our own words in `docs/DESIGN.md` and `docs/brand/skills-evaluation.md`; no third-party file is vendored. Any install needs a new row with a pinned SHA and P03/P04 sign-off.

| Name | Source | Version / commit | Purpose | Status |
|------|--------|------------------|---------|--------|
| frontend-design (skill) | `anthropics/skills` `skills/frontend-design` | `6e83444ffacecd38b93d1be8381967de84a427f6` (folder last changed `41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f`) | Design principles reference | Adopt partially (reference only). P01 |
| impeccable | `pbakaus/impeccable` | `63469aab280ac4e0829ef97f85f7a224c85569ca` | Craft floor and refusal list reference | Adopt partially (reference only). **CLI, engine binary, hooks and live mode rejected.** P01 |
| Emil Kowalski skills | `emilkowalski/skills` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | Motion and interaction principles | Adopt partially (reference only); scripts rejected. P01 |
| web-design-guidelines | `vercel-labs/agent-skills` `skills/web-design-guidelines` | `5a37a6329fbad3666c3207392a6a7c0110e92efb`; rules snapshot `web-interface-guidelines@434b7f91364665f2f733b310ec54809bf8f37937`, SHA-256 `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234` (checked against the file) | UI review checklist | Adopt (instructions only; vendoring is P03/P04's call). P01 |
| agent-browser | `vercel-labs/agent-browser` | `d4dff9dfdb2656785d3e3ede9ae89f28c06b8c7d` | Browser automation CLI | Rejected for now (global install, postinstall binary download, broad scope). P01 |

## Engineering tooling

These project-scoped dependencies and CI tools are separate from the design references above.

| Tool | Pinned version | Source and purpose |
| --- | --- | --- |
| Next.js and Next ESLint plugin | 16.5.0 | [Next.js releases](https://github.com/vercel/next.js/releases) for App Router static export and framework lint rules. |
| React and React DOM | 19.3.1 | [React releases](https://github.com/facebook/react/releases) for the UI and tool components. |
| TypeScript | 6.0.3 | [TypeScript releases](https://github.com/microsoft/TypeScript/releases) for strict typechecking within Next ESLint’s supported range. |
| Node, React and React DOM types | 22.20.7, 19.3.3, 19.3.0 | [DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped) for runtime and JSX types. |
| Tailwind CSS and Tailwind PostCSS plugin | 4.3.5 | [Tailwind releases](https://github.com/tailwindlabs/tailwindcss/releases) for CSS utilities and the neutral token layer. |
| PostCSS | 8.5.34 | [PostCSS releases](https://github.com/postcss/postcss/releases) for the CSS build. |
| ESLint and Prettier | 10.16.0, 3.10.2 | [ESLint releases](https://github.com/eslint/eslint/releases) and [Prettier releases](https://github.com/prettier/prettier/releases). |
| ESLint JS, React Hooks and TypeScript ESLint | 10.0.1, 7.1.1, 8.74.0 | [ESLint JS](https://www.npmjs.com/package/@eslint/js), [React Hooks lint rules](https://react.dev/reference/eslint-plugin-react-hooks), and [typescript-eslint releases](https://github.com/typescript-eslint/typescript-eslint/releases) provide ESLint 10 compatible rules. |
| Vitest | 5.1.2 | [Vitest releases](https://github.com/vitest-dev/vitest/releases) for content, manifest and encoder checks. |
| Playwright and axe integration | 1.65.2, 4.14.1 | [Playwright releases](https://github.com/microsoft/playwright/releases) and [axe-core integrations](https://github.com/dequelabs/axe-core-npm/releases) for browser and accessibility checks. |
| parse5 | 8.1.1 | [parse5 releases](https://github.com/inikulin/parse5/releases) for locating inline scripts in exported HTML while preserving the original markup. Build-time only. |
| GitHub checkout and Node setup | v7.0.1, v7.2.0 | [checkout release commit](https://github.com/actions/checkout/commit/3d3c42e5aac5ba805825da76410c181273ba90b1) and [setup-node release commit](https://github.com/actions/setup-node/commit/8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce). Workflow uses full commit SHAs. |
| Gitleaks | 8.30.1 | [Gitleaks release assets](https://github.com/gitleaks/gitleaks/releases/expanded_assets/v8.30.1). CI pins and checks the Linux x64 archive SHA-256 before execution. |

All npm dependencies install at project scope. The npm lockfile records the exact resolved dependency tree. CI uses Node 22 LTS so its patch releases stay current. The Maestri workspace and messaging skills and the built-in Sites and verification guidance supported the local workflow. No third-party skills or scaffolding scripts were installed.

Gate A reviewers can use [Google Chrome Lighthouse 12.8.2](https://github.com/GoogleChrome/lighthouse/releases/tag/v12.8.2), maintained by the Chrome Lighthouse team and licensed under [Apache-2.0](https://github.com/GoogleChrome/lighthouse/blob/v12.8.2/LICENSE). Use the isolated scratch install in the README. The repository does not include this CLI or its audited transitive packages.

## Self-hosted Plotted fonts

The site serves WOFF2 files derived from these Latin variable builds, with the upstream SIL OFL 1.1 licences, from its own origin.

| Font | Version | Upstream download | SHA-256 |
| --- | --- | --- | --- |
| Hanken Grotesk | 3.013, Google Fonts v12 | [Latin WOFF2](https://fonts.gstatic.com/s/hankengrotesk/v12/ieVn2YZDLWuGJpnzaiwFXS9tYtpd59A.woff2) and [upstream OFL](https://github.com/marcologous/hanken-grotesk/blob/master/OFL.txt) | `e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5` |
| Martian Mono | 1.000, Google Fonts v6 | [Latin WOFF2](https://fonts.gstatic.com/s/martianmono/v6/2V0aKIcADoYhV6w87xrTKjsSBanI.woff2) and [upstream OFL](https://github.com/evilmartians/mono/blob/main/OFL.txt) | `f9c1655c2c9d1ed5bb8b301a57d1169a1123ffef1a588dc50a7a487810f7d732` |

The browser WOFF2 files are derived from the Latin downloads above using the locally available fontTools 4.25.0 `varLib.instancer`. Both keep the upstream Latin glyph set and Unicode coverage. Hanken retains weights 400–600. Martian uses weight 400 and width 87.5%. The upstream OFL texts are shipped alongside them.

| Derived WOFF2 | SHA-256 |
|---|---|
| `hanken-grotesk-latin.woff2` | `8d8daa371b07d1d6a14648b73bccef3780fc9ea674799458143e50931725b5e9` |
| `martian-mono-latin.woff2` | `55258b3aee4815ca385d5e93114030cfe0dfd6ef7697732a1cd9818c2c228c14` |

The Open Graph renderer uses a build-only Hanken TrueType subset at weight 600, derived from the same Latin WOFF2 with fontTools 4.25.0 and limited to the letters in Callum Grey. SHA-256 `cd1e60968fdef892c3f9ed63cb4f492bcbd104d61c722a701085f4b6cd89c5a9`.
