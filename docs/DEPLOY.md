# Deploying the preview to Cloudflare Pages

This is the owner's runbook for D-037: Cloudflare Pages on the free plan, through Git integration. The site goes to its own `*.pages.dev` address (D-036). It stays `noindex` and **is not a launch**: launching still needs Gate B approval.

Only the owner creates the Cloudflare account and connects the repository. No credentials, tokens or account details pass through agents, chat or this repository.

Cloudflare's documentation was read on 2026-12-06. Steps marked **(unverified)** are not stated on the pages cited, so check them on screen.

> **Note on Workers Builds.** Cloudflare's Git integration guide now opens with: "For new Git-connected web applications, use Workers Builds." This runbook follows D-037, which chose **Pages**. Pages still supports Git integration and is documented below. If the dashboard steers you towards a Worker, choose the Pages path ("Continue to Pages" or "Get started" at the bottom of the page). Ask M00 before choosing Workers instead, because that needs a new decision.

## 1. Create the project
Source: [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/) and [GitHub integration](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/).

1. In the Cloudflare dashboard, open **Workers & Pages**.
2. Select **Create application** if you are prompted. At the bottom of the page, select **Get started** or **Continue to Pages**.
3. Select **Import an existing Git repository**, then **GitHub**.
4. Cloudflare asks you to install the **Cloudflare Workers and Pages** GitHub app. Choose **Only select repositories** and select **only this repository**. Never choose "All repositories".
   - You can change this later at <https://github.com/settings/installations>, or from the project's **Settings → Build → Git Repository → Manage**.
5. Select the repository, then **Begin setup**.
6. On **Set up builds and deployments**, enter these values:

| Field | Value |
|---|---|
| Project name | Your choice. It becomes `<project>.pages.dev`. Avoid personal details you would not want public |
| Production branch | `main` |
| Framework preset | **None**. Cloudflare's docs don't name this option, so pick the entry with no framework **(unverified label)** |
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | Leave empty (repository root) |
| Environment variables | `NODE_VERSION` = `22`, which matches CI (`.github/workflows/ci.yml`). Add nothing else here: **no `SITE_INDEXABLE`** and no `SITE_SYNTHETIC` |

7. Select **Save and Deploy**.
8. **Required:** set the production address. After the first deploy, note the project's address as the dashboard shows it (`https://<project>.pages.dev`). In the project, open **Settings → Variables and Secrets** and add `SITE_URL` with that address. Scope it to the **Production** environment **only** and leave Preview without it.
   - **(Unverified)** The docs we read don't describe the Production/Preview split, so check it on screen. If the dashboard offers no split, set it anyway. Previews would then also name the production address, which is harmless while everything is `noindex`, and tell M00.
   - Then start a new production deployment, for example the next merge to `main`: "Changes take effect on the next deployment" ([build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/#environment-variables)). The docs don't mention a "retry deployment" button **(unverified)**. Until that next deployment, production still names its per-deployment address.
   - **Why:** without it, each production build names its own per-deployment address in the canonical URL, `og:url` and `og:image` (see below). Those addresses are deleted after 30 days unless they are among the 100 most recent, so a shared link's image would stop working, which is what D-033 guards against.
   - `SITE_URL` does not enable indexing. That still needs `SITE_INDEXABLE=true` and Gate B.
   - Previews keep their own address from `CF_PAGES_URL`.

Source for `NODE_VERSION`: [Build image](https://developers.cloudflare.com/pages/configuration/language-support-and-tools/). The variable sets the Node.js version, and the v3 build image does not read `package.json` `engines`.

### Which address the pages name
Cloudflare injects `CF_PAGES=1` and `CF_PAGES_URL` ("the URL the page will be deployed at") into every build ([build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/#environment-variables)).

When `SITE_URL` is unset, `src/lib/site.ts` uses the origin of `CF_PAGES_URL` for the canonical URL, `og:url`, the image URLs, robots and the sitemap. No Cloudflare build ever names `callumgrey.dev` (D-033, D-036). If `CF_PAGES_URL` is missing or not an HTTPS URL, the build fails rather than fall back to the planned origin.

- **(Unverified)** The docs don't give the format of `CF_PAGES_URL`. It is probably the per-deployment address, `<hash>.<project>.pages.dev`, so without step 8 the production canonical URL would change with every deployment.
- An explicit `SITE_URL` always wins over `CF_PAGES_URL`, which is why step 8 makes production stable.

## 2. Settings to keep off
These settings would add third-party scripts or rewrite the pages. Either breaks the CSP (`script-src 'self'`, no `unsafe-inline`) and the "no third-party requests" gate.

- **Web Analytics:** keep it off (project → **Metrics → Web Analytics**). When it is enabled, Cloudflare "will automatically add the JavaScript snippet to your Pages site on the next deployment" ([Web Analytics](https://developers.cloudflare.com/web-analytics/get-started/)).
- **Rocket Loader, Email Address Obfuscation and Auto Minify:** keep them off. These are zone settings and apply only if you later add a custom domain on a Cloudflare zone. The Pages docs don't say whether they affect `*.pages.dev` **(unverified)**.
- **Zone caching rules:** add none. On a proxied custom domain, "Cache Rules and legacy Page Rules can cache responses in your zone before requests reach Pages" ([Serving Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/)).
- **Paid features:** enable none. Stay on the free plan.

## 3. Restrict access until Gate B (recommended)
Cloudflare Access is free on the Zero Trust free plan. Use it to limit the site to the owner until Gate B.

- **Previews:** project → **Settings → General → Enable access policy**. By default, preview URLs are public. This protects previews only, "and not your `*.pages.dev` domain or custom domain" ([preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/)).
- **Production `*.pages.dev`:** this needs the separate Access steps on the [known issues](https://developers.cloudflare.com/pages/platform/known-issues/) page. Follow them as written there **(not reproduced here; unverified by us)**.

Preview deployments are built for every branch other than `main`. Each has a hash address, `<hash>.<project>.pages.dev`, and a branch alias, `<branch>.<project>.pages.dev`. Cloudflare sends `X-Robots-Tag: noindex` on previews, but "By default, these deployment URLs are public" ([preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/)).

**Branch control (required unless the preview Access policy is on).** Agents push work branches to this repository, so without a control every unreviewed branch would get a public preview. Open **Settings → Build → Branch control** and set **Preview branch** to **None** ("Turns off automatic builds for all preview branches"), or to **Custom branches** with include rules for only the branches you choose. Excludes are evaluated before includes, so never put `*` in excludes. Keep the production branch `main`, with automatic production deployments on ([branch deployment controls](https://developers.cloudflare.com/pages/configuration/branch-build-controls/)).

## 4. Robots and headers in this build
- Every page carries `<meta name="robots" content="noindex, nofollow">` unless a launch build sets `SITE_INDEXABLE=true` with an explicit `SITE_URL` and passes the launch guard.
- As a second safeguard, the export step (`scripts/harden-export.mjs`) adds a marked `/*` rule with `X-Robots-Tag: noindex` to `out/_headers` for every build that is not indexable. A launch build doesn't get the rule. The source `public/_headers` must never set `X-Robots-Tag` itself, and the build fails if it does.
- On Pages, a request matching several `_headers` rules inherits all of their headers. A header set twice is joined with a comma ([headers](https://developers.cloudflare.com/pages/configuration/headers/)).
- Limits: 100 header rules, 2,000 characters per line, and 2,100 redirects. `_redirects` is applied before `_headers` ([redirects](https://developers.cloudflare.com/pages/configuration/redirects/)).

## 5. After the first deploy: what M00 and P04 will verify
Send M00 the `*.pages.dev` address only, with no account details. Then M00 and P04 check the following.

1. **Headers:** live response headers match `out/_headers` on `/`, a project page, a tool, `/_next/static/*` and `/_site/scripts/*`. That covers the CSP, HSTS, Referrer-Policy, Permissions-Policy, nosniff, X-Frame-Options, COOP, CORP and immutable caching. Check that no header has been duplicated or joined.
2. **Production address:** the canonical URL, `og:url` and `og:image` on production name the stable `https://<project>.pages.dev` host, not a `<hash>.<project>.pages.dev` deployment address (step 8). Previews, if enabled, name their own address.
3. **Noindex:** every page sends `X-Robots-Tag: noindex` and the robots meta tag. `robots.txt` allows crawling (`Allow: /`), so crawlers can see the noindex signals, and the sitemap is empty. The canonical URL, `og:url` and image URLs name the `pages.dev` host, never `callumgrey.dev`.
4. **CSP:** zero console violations on each route. No injected scripts (no analytics or beacon) and no third-party requests.
5. **Redirects:** each `/insights/…` and `/writing/insight-entry-…` rule returns 301 to its `/writing/…` target.
6. **404:** an unknown path serves `404.html`. Check that the status is 404, because the docs don't state the status for the top-level case **(unverified)**. Also check how Pages handles `/about` against `/about/` and `/about/index.html`; the docs say `/about/index.html` redirects to `/about/`.
7. **Performance:** run LHCI against the hosted URL on the D-032 basis (hosted, 5 runs, median).

## 6. Rollback
Source: [rollbacks](https://developers.cloudflare.com/pages/configuration/rollbacks/).

1. In **Workers & Pages**, open the project, then **Deployments**.
2. In **All deployments**, open the target's three-dot menu, select **Rollback to this deployment**, then confirm.

Any successful production deployment that has not been deleted can be a rollback target. Preview deployments cannot. Deployments older than 30 days are deleted, except the 100 most recent and the current production deployment.

To stop deployments entirely, remove the GitHub app's access to the repository. New builds stop, and existing deployments stay hosted ([GitHub integration](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/)).
