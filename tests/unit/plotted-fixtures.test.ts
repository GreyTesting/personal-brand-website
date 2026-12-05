import { expect, it } from "vitest";

import { projects, writing } from "../../src/content/catalog";
import { plotFromSeed } from "../../src/lib/plot";
import { tools } from "../../src/tools/manifest";

it("gives every fixture figure distinct points after translation", () => {
  const plots = [
    plotFromSeed("callum-grey", "hero"),
    ...projects.map(({ slug }) => plotFromSeed(slug, "detail")),
    ...tools.map(({ slug }) => plotFromSeed(slug, "row")),
    ...writing.map(({ slug }) => plotFromSeed(slug, "end")),
  ];
  const normalized = plots.map(({ points }) => {
    const x0 = Math.min(...points.map(([x]) => x));
    const y0 = Math.min(...points.map(([, y]) => y));
    const sequence = points.map(([x, y]) => [x - x0, y - y0].join(","));
    const forward = sequence.join(" ");
    const reverse = sequence.reverse().join(" ");
    return forward < reverse ? forward : reverse;
  });
  expect(new Set(normalized).size).toBe(plots.length);
});
