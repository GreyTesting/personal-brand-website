import { spawnSync } from "node:child_process";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { expect, test } from "vitest";

const postbuild = fileURLToPath(
  new URL("../../scripts/harden-export.mjs", import.meta.url),
);

test.each([
  [
    "literal placeholder",
    '<meta name="robots" content="noindex">',
    "<p>[PLACEHOLDER: text]</p>",
    "placeholder text",
  ],
  [
    "flagged entry",
    "",
    '<p data-placeholder="true">Placeholder</p>',
    "no noindex directive",
  ],
  [
    "flagged noindex entry",
    '<meta name="robots" content="noindex, nofollow">',
    '<p data-placeholder="true">Placeholder</p>',
    null,
  ],
  ["ready page", "", "<p>Ready for indexing</p>", null],
])(
  "runs the postbuild launch guard for %s",
  async (_, head, body, expected) => {
    const cwd = await mkdtemp(join(tmpdir(), "pbw-launch-"));
    try {
      await mkdir(join(cwd, "out"));
      const index = join(cwd, "out", "index.html");
      const html =
        "<html><head>" + head + "</head><body>" + body + "</body></html>";
      await writeFile(
        index,
        html.replace("<html>", '<html data-site-indexable="true">'),
      );
      const env = { ...process.env, NODE_ENV: "production" };
      delete env.SITE_INDEXABLE;
      const result = spawnSync(process.execPath, [postbuild], {
        cwd,
        env,
        encoding: "utf8",
      });

      if (expected) {
        expect(result.status).toBe(1);
        expect(result.stderr).toContain("Launch guard:");
        expect(result.stderr).toContain(expected);
        await writeFile(index, html);
        const preview = spawnSync(process.execPath, [postbuild], {
          cwd,
          env: { ...env, SITE_INDEXABLE: "false" },
          encoding: "utf8",
        });
        expect(preview.status, preview.stderr).toBe(0);
        const explicit = spawnSync(process.execPath, [postbuild], {
          cwd,
          env: { ...env, SITE_INDEXABLE: "true" },
          encoding: "utf8",
        });
        expect(explicit.status).toBe(1);
        expect(explicit.stderr).toContain(expected);
      } else {
        expect(result.status, result.stderr).toBe(0);
      }
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  },
);

test.each([
  [
    "a synthetic export marked indexable",
    '<html data-site-synthetic="true" data-site-indexable="true">',
    '<meta name="robots" content="noindex">',
    {},
    "SITE_SYNTHETIC cannot be combined",
  ],
  [
    "a synthetic export built with SITE_INDEXABLE=true",
    '<html data-site-synthetic="true">',
    '<meta name="robots" content="noindex">',
    { SITE_INDEXABLE: "true" },
    "SITE_SYNTHETIC cannot be combined",
  ],
  [
    "SITE_SYNTHETIC=true with SITE_INDEXABLE=true",
    "<html>",
    '<meta name="robots" content="noindex">',
    { SITE_INDEXABLE: "true", SITE_SYNTHETIC: "true" },
    "SITE_SYNTHETIC cannot be combined",
  ],
  [
    "a synthetic page without noindex",
    '<html data-site-synthetic="true">',
    "",
    {},
    "Synthetic guard: a synthetic page has no noindex",
  ],
  [
    "a SITE_SYNTHETIC page without noindex",
    "<html>",
    "",
    { SITE_SYNTHETIC: "true" },
    "Synthetic guard: a synthetic page has no noindex",
  ],
  [
    "a noindex synthetic preview",
    '<html data-site-synthetic="true">',
    '<meta name="robots" content="noindex, nofollow">',
    { SITE_SYNTHETIC: "true" },
    null,
  ],
])("the postbuild guard handles %s", async (_, open, head, extra, expected) => {
  const cwd = await mkdtemp(join(tmpdir(), "pbw-synthetic-"));
  try {
    await mkdir(join(cwd, "out"));
    await writeFile(
      join(cwd, "out", "index.html"),
      open + "<head>" + head + "</head><body><p>Fiction</p></body></html>",
    );
    const env = { ...process.env, NODE_ENV: "production", ...extra };
    if (!("SITE_INDEXABLE" in extra)) delete env.SITE_INDEXABLE;
    if (!("SITE_SYNTHETIC" in extra)) delete env.SITE_SYNTHETIC;
    const result = spawnSync(process.execPath, [postbuild], {
      cwd,
      env,
      encoding: "utf8",
    });
    if (expected) {
      expect(result.status).toBe(1);
      expect(result.stderr).toContain(expected);
    } else {
      expect(result.status, result.stderr).toBe(0);
    }
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("the per-page launch check rejects a synthetic document", async () => {
  const { parse } = await import("parse5");
  const { checkLaunchHtml } = await import("../../scripts/launch-guard.mjs");
  const html =
    '<html data-site-synthetic="true"><head><meta name="robots" content="noindex"></head><body></body></html>';
  expect(() => checkLaunchHtml("page.html", html, parse(html))).toThrow(
    "Launch guard: synthetic fixture content cannot be indexed",
  );
});

const sourceHeaders =
  "/*\n  X-Content-Type-Options: nosniff\n\n/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable\n";

test.each([
  ["a build that is not indexable", "false", true],
  ["an indexable launch build", "true", false],
])("writes the export's _headers for %s", async (_, indexable, noindex) => {
  const cwd = await mkdtemp(join(tmpdir(), "pbw-headers-"));
  try {
    await mkdir(join(cwd, "out"));
    await writeFile(
      join(cwd, "out", "index.html"),
      "<html><head></head><body><p>Ready for indexing</p></body></html>",
    );
    await writeFile(join(cwd, "out", "_headers"), sourceHeaders);
    const env = { ...process.env, NODE_ENV: "production" };
    env.SITE_INDEXABLE = indexable;
    delete env.SITE_SYNTHETIC;
    // Run twice: the step must not add the rule a second time.
    for (let run = 0; run < 2; run++) {
      const result = spawnSync(process.execPath, [postbuild], {
        cwd,
        env,
        encoding: "utf8",
      });
      expect(result.status, result.stderr).toBe(0);
    }
    const headers = await readFile(join(cwd, "out", "_headers"), "utf8");
    expect(headers.startsWith(sourceHeaders)).toBe(true);
    expect(headers.match(/X-Robots-Tag: noindex/g) ?? []).toHaveLength(
      noindex ? 1 : 0,
    );
    if (noindex)
      expect(headers).toMatch(/\n\/\*\n {2}X-Robots-Tag: noindex\n$/);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("refuses a source _headers that sets X-Robots-Tag itself", async () => {
  const cwd = await mkdtemp(join(tmpdir(), "pbw-headers-"));
  try {
    await mkdir(join(cwd, "out"));
    await writeFile(
      join(cwd, "out", "index.html"),
      "<html><head></head><body><p>Ready</p></body></html>",
    );
    await writeFile(join(cwd, "out", "_headers"), "/*\n  X-Robots-Tag: all\n");
    const result = spawnSync(process.execPath, [postbuild], {
      cwd,
      env: { ...process.env, SITE_INDEXABLE: "false" },
      encoding: "utf8",
    });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("must not set X-Robots-Tag");
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});
