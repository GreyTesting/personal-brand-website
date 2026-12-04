import { describe, expect, it } from "vitest";

import { experience, insights, projects } from "../../src/content/catalog";

describe.each(Object.entries({ experience, insights, projects }))(
  "%s content",
  (_, entries) => {
    it("has valid, unique slugs and flags placeholder text", () => {
      const slugs = entries.map(({ slug }) => slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const entry of entries) {
        const copy = [
          entry.title,
          entry.summary,
          ...("body" in entry ? entry.body : []),
        ];
        expect(entry.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
        expect(copy.every((part) => part.trim().length > 0)).toBe(true);
        expect(entry.placeholder).toBe(
          copy.some((part) => part.includes("[PLACEHOLDER:")),
        );
      }
    });
  },
);
