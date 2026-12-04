import { spawnSync } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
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
