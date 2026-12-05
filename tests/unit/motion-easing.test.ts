import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, it } from "vitest";

// Motion standards: a pure colour change uses `ease` (DESIGN §3.4, F18).
// plot-settle cross-fades the stroke from --accent to --ink.
it("eases the colour-only plot settle with ease at --dur-settle", () => {
  const css = readFileSync(
    join(process.cwd(), "src/styles/figure.css"),
    "utf8",
  ).replace(/\s+/g, " ");
  const uses = [...css.matchAll(/plot-settle ([^,;]+)/g)]
    .map((match) => match[1].trim())
    .filter((value) => !value.startsWith("{"));
  expect(uses.length).toBe(3);
  for (const use of uses)
    expect(use).toBe("var(--dur-settle) ease var(--dur-plot) both");
});
