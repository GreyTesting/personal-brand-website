import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

// Brief §2.9 (F7): the default export must not contain the synthetic
// design-review fixture anywhere: HTML, RSC payloads, JS chunks or CSS text.
const markers = [
  "Synthetic:",
  "[SYNTHETIC]",
  "(fictional)",
  "data-site-synthetic",
  "Synthetic content. Every title",
];

test("the default export contains no synthetic fixture content", async () => {
  test.skip(test.info().project.name !== "chromium-1280", "Reads files once.");
  const files = (await readdir("out", { recursive: true, withFileTypes: true }))
    .filter(
      (entry) =>
        entry.isFile() && /\.(?:html|js|txt|json|css|xml)$/.test(entry.name),
    )
    .map((entry) => join(entry.parentPath, entry.name));
  expect(files.some((file) => file.endsWith(".js"))).toBe(true);
  const hits: string[] = [];
  for (const file of files) {
    const text = await readFile(file, "utf8");
    for (const marker of markers)
      if (text.includes(marker)) hits.push(file + ": " + marker);
  }
  expect(hits).toEqual([]);
});
