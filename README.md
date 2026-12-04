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

Open http://localhost:3000. To serve the production export locally, run `npm run build` and then `npm run preview`. The preview listens on loopback at port 3000. Set `PORT` to use another port. Deployable files are written to `out/`.

```sh
npx playwright install chromium
npm run build && npm run lint && npm run typecheck && npm test && npm run test:e2e
npm audit --audit-level=high
```

Use `npm run format` to apply Prettier. Placeholder content is in `src/content/catalog.ts` and `src/tools/manifest.ts`. Set `SITE_URL` at build time to override the example canonical origin. Indexing is off by default. Set `SITE_INDEXABLE=true` with an approved HTTPS `SITE_URL` only for the production build after launch approval. See the [architecture and hosting notes](docs/ARCHITECTURE.md).

## Licensing
No licence has been granted yet. Until the owner approves one, all rights are reserved. Personal branding, the monogram, photography and written content are **not** covered by any future source-code licence.
