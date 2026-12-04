# Approved skills & tools — provenance

| Name | Source | Version / commit | Purpose | Status |
|------|--------|------------------|---------|--------|
| _evaluation in progress (P01/P03, Cycle 00)_ | | | | |

## Engineering tooling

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
