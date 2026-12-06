# personal-brand-website

Source for the personal website of Callum Grey: technology professional, engineer and creator.

> **Status:** in development, not yet launched. See [`docs/STATUS.md`](docs/STATUS.md).

## Documentation

- [Project scope](docs/PROJECT.md) · [Design](docs/DESIGN.md) · [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md) · [Decisions](docs/DECISIONS.md) · [Skills provenance](docs/SKILLS.md)
- [Agent instructions](AGENTS.md) · [Security policy](SECURITY.md)

## Setup

Use Node.js 22 LTS (22.12 or newer) and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To serve the production export locally, run `npm run build` and then `npm run preview`. The preview listens on loopback at port 3000. Set `PORT` to use another port. Deployable files are written to `out/`. The preview gzips compressible responses when the client accepts gzip.

```sh
npx playwright install chromium
npm run build && npm run lint && npm run typecheck && npm test && npm run test:e2e
npm audit --audit-level=high
```

Use `npm run format` to apply Prettier. Placeholder content is in `src/content/catalog.ts` and `src/tools/manifest.ts`. Canonical, Open Graph and sitemap URLs resolve against one origin, `site.origin` in `src/lib/site.ts`. It defaults to the planned production origin `https://callumgrey.dev` (D-021, configuration only: nothing is purchased or deployed), except on Cloudflare Pages, where it defaults to the deployment URL (`CF_PAGES_URL`; see [deployment](docs/DEPLOY.md)). Every pre-launch page is `noindex`. Supply `SITE_URL` to represent a specific preview. Production indexing requires `SITE_INDEXABLE=true` and an explicit, approved HTTPS `SITE_URL`. The build rejects placeholder copy before an indexable export can ship. See the [architecture and hosting notes](docs/ARCHITECTURE.md).

## Synthetic long-content fixture (design review only)

`SITE_SYNTHETIC=true npm run build` (or `SITE_SYNTHETIC=true npm run dev`) swaps the placeholder copy for fictional, realistic-length titles, summaries, fact sheets, experience entries and an article from `src/content/synthetic.ts`, so layouts can be reviewed at real lengths. Every page shows a “Synthetic” notice, titles start with `[SYNTHETIC]`, organisations are marked “(fictional)” and dates sit in the 2030s. Contact details stay as placeholders.

The default build never includes this content. A synthetic build is never indexable: `src/lib/site.ts` refuses `SITE_INDEXABLE=true` with it, and the postbuild guard fails if a synthetic export is in launch mode or if any synthetic page lacks `noindex`. Rebuild without the flag before running the browser suite or deploying.

## Gate A Lighthouse measurements

Build the candidate and leave `npm run preview` running in a separate terminal on its assigned port. Use the same machine, Node, Playwright Chromium and Lighthouse versions for every candidate. Run the Home and Project detail URLs in sequence with other heavy work paused.

Install the approved measurement CLI in a fresh scratch directory outside the repo. Lighthouse 12.8.2 has high-severity transitive npm advisories and belongs in this local, isolated measurement workflow (D-105). Use only trusted loopback previews with synthetic content.

```sh
pbw_lh_dir=$(mktemp -d "${TMPDIR:-/tmp}/pbw-lighthouse.XXXXXXXX")
npm install --prefix "$pbw_lh_dir" --save-exact --no-fund lighthouse@12.8.2
export LIGHTHOUSE_BIN="$pbw_lh_dir/node_modules/.bin/lighthouse"
export CHROME_PATH="$(node -p 'require("@playwright/test").chromium.executablePath()')"
npm run lighthouse -- http://127.0.0.1:3000/
npm run lighthouse -- http://127.0.0.1:3000/projects/project-entry-one/
```

The runner uses three fresh Headless Chrome sessions and Lighthouse's mobile emulation with simulated throttling. It writes raw runs and `median.json` to a new gitignored `lighthouse/mobile-*/` folder per URL. The summary includes LCP, CLS, TBT, total transfer bytes, font transfer bytes and the performance score.

## Licensing

No licence has been granted yet. Until the owner approves one, all rights are reserved. Personal branding, the monogram, photography and written content are **not** covered by any future source-code licence.
