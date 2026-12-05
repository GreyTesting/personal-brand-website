# Approved skills & tools — provenance

The first table records the Gate A review. Cycle 02.5 project installations and their exact pins are below.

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

The Open Graph renderer uses build-only TrueType instances, derived from the shipped Latin WOFF2 files above with fontTools 4.25.0 (`varLib.instancer`, saved unflavoured), because the renderer cannot read WOFF2. They keep the full Latin glyph set, so per-project cards (Cycle 03 item 13) can set any title and readout. They are never served to browsers.

| File | Derivation | SHA-256 |
| --- | --- | --- |
| `src/app/assets/hanken-og.ttf` | Hanken Grotesk instanced at weight 600 | `141c66ea120c645e2b62b2080114472b4d742220779bffeb65e3b548046e3275` |
| `src/app/assets/martian-og.ttf` | Martian Mono, already static (400, width 87.5%) | `110f29dc5a083b93ea5fb602a01c8166e0df8dc6a6170183426c56318260c7bd` |

## Cycle 02.5 project tooling

The [skills lock](../.agents/skills.lock.json) records the exact approved file lists, upstream paths and per-file SHA-256 digests. Codex CLI 0.174.0 listed all nine project skills through `skills/list`. Claude Code 2.1.337 listed the same nine in its project initialization inventory. All vendored files are canonical under `.agents/skills/`. Relative links expose the same nine skills to Claude Code. [Project skill precedence](../.agents/skills/README.md)

| Tool or skill | Source and exact pin | Licence and scope |
| --- | --- | --- |
| Impeccable | [pbakaus/impeccable](https://github.com/pbakaus/impeccable/tree/fd00b34ef636a3b69b82e500b18370664dc9274e) | Apache-2.0. 21 instruction files plus LICENSE and NOTICE. |
| Emil Kowalski skills | [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/f2a50de0df80919bea4a498af1c7d2b38bce5ebf) | MIT. Six animation and layout-shift skills, ten Markdown files plus the shared licence. |
| Frontend Design | [anthropics/skills](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design) | Apache-2.0. SKILL.md and LICENSE.txt. |
| Web Design Guidelines | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines) | Two Markdown files. The wrapper declares MIT in its README. The bundled rule snapshot carries the [upstream MIT licence](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/LICENSE). |
| Agent Browser | [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser/tree/0d418bb0eb2a9b581670bd6ac69f1d0d5e237554) | Rejected in P04 vetting. |
| Lighthouse CI | [GoogleChrome/lighthouse-ci](https://github.com/GoogleChrome/lighthouse-ci/tree/947c5790b8e2c29259c65a6cfebfb89432555bc8), npm 0.16.1 | Apache-2.0. [Isolated CI setup and audit](../tools/lhci/README.md). |
| GitHub artifact upload | [actions/upload-artifact v7.0.2](https://github.com/actions/upload-artifact/commit/cf430e030ddbb5b0abf93d22962f4752f3646cd9) | Publishes the isolated job’s filesystem reports as a GitHub Actions artifact. |
