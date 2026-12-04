import { describe, expect, it } from "vitest";

import { experience, insights, projects } from "../../src/content/catalog";

describe.each(Object.entries({ experience, insights, projects }))(
  "%s content",
  (_, entries) => {
    it("has valid, unique slugs and visibly labelled placeholders", () => {
      expect(entries).toHaveLength(2);
      const slugs = entries.map(({ slug }) => slug);
      expect(new Set(slugs).size).toBe(slugs.length);

      for (const entry of entries) {
        expect(entry.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
        expect(entry.placeholder).toBe(true);
        expect(entry.title).toMatch(/^\[PLACEHOLDER: .+\]$/);
        expect(entry.summary).toMatch(/^\[PLACEHOLDER: .+\]$/);
        if ("body" in entry) {
          expect(entry.body.length).toBeGreaterThan(0);
          expect(
            entry.body.every((paragraph) =>
              /^\[PLACEHOLDER: .+\]$/.test(paragraph),
            ),
          ).toBe(true);
        }
      }
    });
  },
);
