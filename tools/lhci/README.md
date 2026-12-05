# Lighthouse CI

The isolated CI job builds the static export, runs the gzip preview on loopback, and measures Home and a representative project detail. The lockfile pins `@lhci/cli@0.16.1` and Lighthouse 13.6.0. The job selects the hosted Ubuntu runner’s installed Google Chrome with `CHROME_PATH` and prints its version and installs this tree with `npm ci --ignore-scripts --prefix tools/lhci`. Lighthouse CI requires Node 22.19 or later. The site has its own Node and dependency requirements.

Each URL is measured five times with mobile emulation and simulated throttling. Assertions use medians. LCP above 2.5 seconds warns until Gate B. CLS above 0.1, accessibility below 1 and SEO below 1 fail. The SEO check excludes the crawlability audit for this pre-launch build. Playwright checks that pre-launch robots metadata still prevents indexing.

Reports are written to `lighthouse/ci/` with Lighthouse CI’s filesystem target and retained as a GitHub Actions artifact. The job uses no Lighthouse CI server, public report bucket or App token.

The isolated audit found four moderate findings through `chrome-launcher → rimraf → glob`. Lantern accepted these for the fixed Chrome profile cleanup path, which supplies no untrusted ignore patterns or paths. CI repeats the separate audit and fails on high or critical findings. [Lighthouse CI config reference](https://googlechrome.github.io/lighthouse-ci/docs/configuration.html)
