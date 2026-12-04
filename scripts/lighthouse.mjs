import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { isAbsolute, join } from "node:path";
import { promisify } from "node:util";

import { chromium } from "@playwright/test";

const args = process.argv.slice(2);
let url;
try {
  url = new URL(args[0]);
} catch {
  throw new Error("Usage: npm run lighthouse -- http://127.0.0.1:3000/");
}
if (
  args.length !== 1 ||
  !["http:", "https:"].includes(url.protocol) ||
  !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) ||
  url.username ||
  url.password ||
  url.search ||
  url.hash
) {
  throw new Error(
    "Provide one local preview URL with no credentials, query or fragment.",
  );
}

const cli = process.env.LIGHTHOUSE_BIN;
if (!cli || !isAbsolute(cli)) {
  throw new Error(
    "Set LIGHTHOUSE_BIN to the absolute path of the isolated Lighthouse executable.",
  );
}
const run = promisify(execFile);
await mkdir("lighthouse", { recursive: true });
const directory = await mkdtemp(
  join("lighthouse", "mobile-" + (url.port || "default") + "-"),
);
const runs = [];
let environment;

for (let index = 1; index <= 3; index++) {
  const path = join(directory, "run-" + index + ".json");
  await run(
    cli,
    [
      url.href,
      "--form-factor=mobile",
      "--throttling-method=simulate",
      "--chrome-flags=--headless=new",
      "--no-enable-error-reporting",
      "--quiet",
      "--output=json",
      "--output-path=" + path,
    ],
    {
      env: {
        ...process.env,
        CHROME_PATH: process.env.CHROME_PATH ?? chromium.executablePath(),
      },
      timeout: 120_000,
    },
  );

  const result = JSON.parse(await readFile(path, "utf8"));
  if (result.runtimeError) throw new Error(result.runtimeError.message);
  if (new URL(result.finalDisplayedUrl).origin !== url.origin) {
    throw new Error("Lighthouse navigation left the local preview origin.");
  }

  const { audits } = result;
  const requests = audits["network-requests"].details.items;
  const metrics = {
    lcpMs: audits["largest-contentful-paint"].numericValue,
    cls: audits["cumulative-layout-shift"].numericValue,
    tbtMs: audits["total-blocking-time"].numericValue,
    transferBytes: audits["total-byte-weight"].numericValue,
    fontBytes: requests
      .filter((request) => request.resourceType === "Font")
      .reduce((sum, request) => sum + request.transferSize, 0),
    performanceScore: result.categories.performance.score,
  };
  if (!Object.values(metrics).every(Number.isFinite)) {
    throw new Error(
      "Lighthouse did not report all Gate A metrics for " + url.href,
    );
  }

  environment ??= {
    lighthouseVersion: result.lighthouseVersion,
    chromeUserAgent: result.environment.hostUserAgent,
    nodeVersion: process.version,
    settings: result.configSettings,
  };
  runs.push(metrics);
}

const median = Object.fromEntries(
  Object.keys(runs[0]).map((metric) => [
    metric,
    runs.map((run) => run[metric]).sort((a, b) => a - b)[1],
  ]),
);
const file = join(directory, "median.json");
await writeFile(
  file,
  JSON.stringify({ url: url.href, environment, runs, median }, null, 2) + "\n",
);
console.log(JSON.stringify(median, null, 2));
console.log("Wrote " + file);
