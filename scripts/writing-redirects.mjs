import { mkdir, writeFile } from "node:fs/promises";
import { isAbsolute, join, relative, sep } from "node:path";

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
    const dir = join(output, "insights", subdir);
    await mkdir(dir, { recursive: true });
    await writeFile(
      join(dir, "index.html"),
      [
        "<!doctype html>",
        '<html lang="en"><head><meta charset="utf-8">',
        "<title>Writing has moved</title>",
        '<meta name="robots" content="noindex, nofollow">',
        '<meta http-equiv="refresh" content="0; url=' + target + '">',
        "</head><body><main><h1>Writing has moved</h1>",
        '<p><a href="' + target + '">Continue to Writing</a></p>',
        "</main></body></html>",
      ].join("\n") + "\n",
    );
  }
}
