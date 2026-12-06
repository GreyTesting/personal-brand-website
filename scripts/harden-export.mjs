import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { parse } from "parse5";

import {
  checkLaunchHtml,
  checkSyntheticHtml,
  isSyntheticDocument,
} from "./launch-guard.mjs";
import { writeLegacyWritingPages } from "./writing-redirects.mjs";

const output = "out";
const rootPage = parse(await readFile(join(output, "index.html"), "utf8"));
const root = rootPage.childNodes.find((node) => node.tagName === "html");
const launch =
  process.env.SITE_INDEXABLE === "true" ||
  root?.attrs.some(
    ({ name, value }) => name === "data-site-indexable" && value === "true",
  );
const synthetic =
  process.env.SITE_SYNTHETIC === "true" || isSyntheticDocument(rootPage);
if (launch && synthetic) {
  throw new Error(
    "Launch guard: SITE_SYNTHETIC cannot be combined with SITE_INDEXABLE=true.",
  );
}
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
  if (synthetic || isSyntheticDocument(document))
    checkSyntheticHtml(path, document);
  const edits = [];
  const scriptNodes = [...scriptElements(document)];
  let lastInlineEnd = 0;

  for (const { node: script, module } of inlineScripts(scriptNodes)) {
    if (script.attrs.some(({ name }) => name === "async")) {
      throw new Error(
        "Cannot preserve execution order for an inline async script in " + path,
      );
    }
    const deferred =
      module || script.attrs.some(({ name }) => name === "defer")
        ? ""
        : " defer";
    const { startTag, endTag, endOffset } = script.sourceCodeLocation;
    lastInlineEnd = endOffset;
    const code = html.slice(startTag.endOffset, endTag.startOffset);
    const name = createHash("sha256").update(code).digest("hex") + ".js";
    scripts.set(name, code);
    edits.push({
      start: startTag.endOffset - 1,
      end: endTag.startOffset,
      replacement:
        ' src="/' + scriptDirectory + "/" + name + '"' + deferred + ">",
    });
  }

  // Next's async runtime can finish hydration before later deferred Flight data arrives.
  // Queue only its parser-discovered async chunks after the extracted scripts.
  if (lastInlineEnd) {
    const framework = [];
    for (const script of scriptNodes) {
      const src = script.attrs.find(({ name }) => name === "src")?.value;
      const location = script.sourceCodeLocation;
      const asyncAttr = location?.attrs?.async;
      if (!src?.startsWith("/_next/static/") || !asyncAttr) continue;

      const { startOffset, endOffset } = location;
      framework.push(
        html.slice(startOffset, asyncAttr.startOffset) +
          "defer" +
          html.slice(asyncAttr.endOffset, endOffset),
      );
      edits.push({ start: startOffset, end: endOffset, replacement: "" });
    }
    edits.push({
      start: lastInlineEnd,
      end: lastInlineEnd,
      replacement: framework.join(""),
    });
  }

  let updated = html;
  for (const { start, end, replacement } of edits.sort(
    (a, b) => b.start - a.start || b.end - a.end,
  )) {
    updated = updated.slice(0, start) + replacement + updated.slice(end);
  }
  if (updated !== html) await writeFile(path, updated);
}

await Promise.all(
  Array.from(scripts, ([name, code]) =>
    writeFile(join(output, scriptDirectory, name), code),
  ),
);

await writeLegacyWritingPages(output, htmlFiles);

// Belt and braces: a build that is not indexable also sends noindex as a
// header on every path. Only the export's copy of _headers changes; the
// source file in public/ carries no robots rule, so a launch build has none.
const headersPath = join(output, "_headers");
const noindexBlock =
  "\n# Not indexable: added by scripts/harden-export.mjs\n/*\n  X-Robots-Tag: noindex\n";
const headers = await readFile(headersPath, "utf8").catch((error) => {
  if (error.code === "ENOENT") return "";
  throw error;
});
const sourceHeaders = headers.replace(noindexBlock, "");
if (/^\s*X-Robots-Tag\s*:/im.test(sourceHeaders)) {
  throw new Error(
    "_headers must not set X-Robots-Tag: the export step adds it to builds that are not indexable.",
  );
}
const exportHeaders = launch ? sourceHeaders : sourceHeaders + noindexBlock;
if (exportHeaders !== headers) await writeFile(headersPath, exportHeaders);

console.log(
  (launch ? "" : "Headers: noindex for every path. ") +
    "CSP: wrote " +
    scripts.size +
    " non-blocking same-origin scripts for " +
    htmlFiles.length +
    " HTML files.",
);

function* scriptElements(node) {
  if (node.tagName === "script") yield node;
  for (const child of node.childNodes ?? []) yield* scriptElements(child);
}

function* inlineScripts(nodes) {
  for (const node of nodes) {
    if (node.attrs.some(({ name }) => name === "src")) continue;
    const type = node.attrs
      .find(({ name }) => name === "type")
      ?.value.trim()
      .toLowerCase();

    // JSON metadata stays inline. Executable Next.js bootstrap must use a same-origin URL.
    if (
      !type ||
      ["text/javascript", "application/javascript", "module"].includes(type)
    ) {
      yield { node, module: type === "module" };
    } else if (!["application/json", "application/ld+json"].includes(type)) {
      throw new Error(
        "Unsupported inline script type in static export: " + type,
      );
    }
  }
}
