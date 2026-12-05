import { readFile } from "node:fs/promises";

import { expect, it } from "vitest";

import { writing, writingAliases } from "../../src/content/catalog";
import renames from "../../src/content/writing-renames.json";
// @ts-expect-error The build script is plain JavaScript without types.
import { redirectRules } from "../../scripts/writing-redirects.mjs";

it("keeps public/_redirects in step with writing-renames.json", async () => {
  const rules = (await readFile("public/_redirects", "utf8"))
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith("#"));
  // If this fails, replace the rules in public/_redirects with `expected`.
  const expected: string[] = redirectRules();
  expect(rules).toEqual(expected);
});

it("renders every renamed slug as an alias of an existing article", () => {
  expect([...writingAliases.keys()]).toEqual(
    renames.renamed.map(({ current }) => current),
  );
  for (const { current, article } of renames.renamed) {
    expect(writingAliases.get(current)?.slug).toBe(article);
    expect(writing.some(({ slug }) => slug === current)).toBe(false);
  }
});
