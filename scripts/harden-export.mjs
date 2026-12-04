import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { parse } from "parse5";

import { checkLaunchHtml } from "./launch-guard.mjs";

const output = "out";
const rootPage = parse(await readFile(join(output, "index.html"), "utf8"));
const root = rootPage.childNodes.find((node) => node.tagName === "html");
const launch =
  process.env.SITE_INDEXABLE === "true" ||
  root?.attrs.some(
    ({ name, value }) => name === "data-site-indexable" && value === "true",
  );
const scriptDirectory = "_site/scripts";
const htmlFiles = (
  await readdir(output, { recursive: true, withFileTypes: true })
).filter((entry) => entry.isFile() && entry.name.endsWith(".html"));
const scripts = new Map();

await mkdir(join(output, scriptDirectory), { recursive: true });

for (const entry of htmlFiles) {
  const path = join(entry.parentPath, entry.name);
  const html = await readFile(path, "utf8");
  const document = parse(html, { sourceCodeLocationInfo: true });
  if (launch) checkLaunchHtml(path, html, document);
  const edits = [];

  for (const script of inlineScripts(document)) {
    const { startTag, endTag } = script.sourceCodeLocation;
    const code = html.slice(startTag.endOffset, endTag.startOffset);
    const name = createHash("sha256").update(code).digest("hex") + ".js";
    scripts.set(name, code);
    edits.push({
      start: startTag.endOffset - 1,
      end: endTag.startOffset,
      replacement: ' src="/' + scriptDirectory + "/" + name + '">',
    });
  }

  // Keep script order and leave the rest of React's HTML and markers untouched.
  let updated = html;
  for (const { start, end, replacement } of edits.reverse()) {
    updated = updated.slice(0, start) + replacement + updated.slice(end);
  }
  if (updated !== html) await writeFile(path, updated);
}

await Promise.all(
  Array.from(scripts, ([name, code]) =>
    writeFile(join(output, scriptDirectory, name), code),
  ),
);

console.log(
  "CSP: wrote " +
    scripts.size +
    " same-origin scripts for " +
    htmlFiles.length +
    " HTML files.",
);

function* inlineScripts(node) {
  if (
    node.tagName === "script" &&
    !node.attrs.some(({ name }) => name === "src")
  ) {
    const type = node.attrs
      .find(({ name }) => name === "type")
      ?.value.trim()
      .toLowerCase();
    // JSON metadata stays inline. Executable Next.js bootstrap must use a same-origin URL.
    if (
      !type ||
      ["text/javascript", "application/javascript", "module"].includes(type)
    ) {
      yield node;
    } else if (!["application/json", "application/ld+json"].includes(type)) {
      throw new Error(
        "Unsupported inline script type in static export: " + type,
      );
    }
  }
  for (const child of node.childNodes ?? []) yield* inlineScripts(child);
}
