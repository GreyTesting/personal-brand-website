import { describe, expect, it } from "vitest";

import { encodeText, maxTextLength } from "../../src/tools/encode";
import { tools } from "../../src/tools/manifest";

describe("tools manifest", () => {
  it("has distinct valid slugs and flags placeholder text", () => {
    expect(new Set(tools.map(({ slug }) => slug)).size).toBe(tools.length);

    for (const tool of tools) {
      expect(tool.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(tool.title.trim()).not.toBe("");
      expect(tool.category.trim()).not.toBe("");
      const hasPlaceholder = [tool.title, tool.summary, tool.category].some(
        (part) => part.includes("[PLACEHOLDER:"),
      );
      expect(tool.placeholder).toBe(hasPlaceholder);
    }
  });
});

describe("Base64 encoder", () => {
  it("encodes ASCII and UTF-8, including non-BMP characters", () => {
    expect(encodeText("hello")).toBe("aGVsbG8=");
    expect(encodeText("café 🚀")).toBe("Y2Fmw6kg8J+agA==");
  });

  it("accepts the maximum length and rejects empty and oversized input", () => {
    expect(encodeText("a".repeat(maxTextLength)).length).toBeGreaterThan(0);
    expect(() => encodeText("")).toThrow(RangeError);
    expect(() => encodeText("a".repeat(maxTextLength + 1))).toThrow(RangeError);
  });
});
