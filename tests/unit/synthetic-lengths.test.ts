import { expect, it } from "vitest";

import {
  syntheticArticle,
  syntheticExperience,
  syntheticLabel,
  syntheticProjects,
  syntheticWriting,
} from "../../src/content/synthetic";

// Brief §2.9: titles of 30–70 characters and summaries of 140–200,
// every human-readable string visibly labelled.
it("keeps the synthetic fixture at realistic, labelled lengths", () => {
  for (const entry of [...syntheticProjects, ...syntheticWriting]) {
    expect(entry.title.length, entry.title).toBeGreaterThanOrEqual(30);
    expect(entry.title.length, entry.title).toBeLessThanOrEqual(70);
    expect(entry.summary.length, entry.summary).toBeGreaterThanOrEqual(140);
    expect(entry.summary.length, entry.summary).toBeLessThanOrEqual(200);
  }
  const strings = JSON.stringify([
    syntheticProjects,
    syntheticWriting,
    syntheticExperience,
    syntheticArticle,
  ]);
  for (const entry of syntheticProjects.filter((project) => project.links)) {
    expect(entry.links).toHaveLength(2);
    expect(entry.links?.some(({ href }) => href.startsWith("https://"))).toBe(
      true,
    );
  }
  for (const value of strings.match(
    /"(?:title|summary|label|organisation|context)":"[^"]*"/g,
  ) ?? [])
    expect(value).toContain(syntheticLabel);
  expect(
    [...syntheticArticle.afterCode, syntheticArticle.opening].every((text) =>
      text.startsWith(syntheticLabel),
    ),
  ).toBe(true);
});
