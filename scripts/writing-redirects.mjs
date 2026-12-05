import { mkdir, writeFile } from "node:fs/promises";
import { isAbsolute, join, relative, sep } from "node:path";

import renames from "../src/content/writing-renames.json" with { type: "json" };

const legacy = renames.legacySection;
const previousSlugs = new Map(
  renames.renamed.map(({ previous, current }) => [current, previous]),
);

/** The Cloudflare Pages rules that public/_redirects must contain, in order. */
export function redirectRules() {
  const renamed = ["/" + legacy + "/", "/writing/"].flatMap((prefix) =>
    renames.renamed.flatMap(({ previous, current }) =>
      ["", "/"].map(
        (suffix) =>
          prefix + previous + suffix + " /writing/" + current + "/ 301",
      ),
    ),
  );
  const section = [
    "/" + legacy + " /writing/ 301",
    "/" + legacy + "/ /writing/ 301",
    "/" + legacy + "/:slug /writing/:slug/ 301",
    "/" + legacy + "/:slug/ /writing/:slug/ 301",
    "/" + legacy + "/* /writing/:splat 301",
  ];
  return [...renamed, ...section];
}

export async function writeLegacyWritingPages(output, htmlFiles) {
  const writing = join(output, "writing");

  for (const entry of htmlFiles) {
    if (entry.name !== "index.html") continue;
    const subdir = relative(writing, entry.parentPath);
    if (isAbsolute(subdir) || subdir === ".." || subdir.startsWith(".." + sep))
      continue;

    const slugPath = subdir
      ? subdir.split(sep).map(encodeURIComponent).join("/") + "/"
      : "";
    const target = "/writing/" + slugPath;
    const dirs = [join(output, legacy, subdir)];
    const previousSlug = previousSlugs.get(subdir);
    if (previousSlug) {
      dirs.push(
        join(output, legacy, previousSlug),
        join(writing, previousSlug),
      );
    }
    const html =
      [
        "<!doctype html>",
        '<html lang="en"><head><meta charset="utf-8">',
        "<title>Writing has moved</title>",
        '<meta name="robots" content="noindex, nofollow">',
        '<meta http-equiv="refresh" content="0; url=' + target + '">',
        "</head><body><main><h1>Writing has moved</h1>",
        '<p><a href="' + target + '">Continue to Writing</a></p>',
        "</main></body></html>",
      ].join("\n") + "\n";
    for (const dir of dirs) {
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, "index.html"), html);
    }
  }
}
