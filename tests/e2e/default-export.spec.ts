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

// P04 L1 (PR #15): a hand copy of unlabelled fixture prose must fail too, so
// every raw string literal of 25+ characters in the fixture is a marker,
// except these, which the fixture deliberately shares with the placeholder
// catalog (two Writing link targets and two Writing titles).
const sharedWithCatalog = [
  "/writing/threat-models-for-small-teams/",
  "/writing/boring-infrastructure/",
  "In praise of boring infrastructure",
  "Notes on reading logs like a detective",
];

async function fixtureLiterals() {
  const source = await readFile("src/content/synthetic.ts", "utf8");
  return [
    ...new Set(
      [...source.matchAll(/"((?:[^"\\]|\\.){25,})"/g)].map((match) => match[1]),
    ),
  ];
}

test("the default export contains no synthetic fixture content", async () => {
  test.skip(test.info().project.name !== "chromium-1280", "Reads files once.");
  const files = (await readdir("out", { recursive: true, withFileTypes: true }))
    .filter(
      (entry) =>
        entry.isFile() && /\.(?:html|js|txt|json|css|xml)$/.test(entry.name),
    )
    .map((entry) => join(entry.parentPath, entry.name));
  expect(files.some((file) => file.endsWith(".js"))).toBe(true);

  const literals = await fixtureLiterals();
  // Guard the scan itself: it must find the fixture's prose, and every
  // allowed overlap must still be a fixture literal.
  expect(literals.length).toBeGreaterThan(50);
  for (const shared of sharedWithCatalog)
    expect(literals, shared).toContain(shared);
  const raw = literals.filter((text) => !sharedWithCatalog.includes(text));

  const hits: string[] = [];
  for (const file of files) {
    const text = await readFile(file, "utf8");
    for (const marker of [...markers, ...raw])
      if (text.includes(marker)) hits.push(file + ": " + marker);
  }
  expect(hits).toEqual([]);
});
