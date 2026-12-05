import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";

import { OgFigure, ogHeadline } from "../../src/lib/og";
import { plotFromSeed } from "../../src/lib/plot";

it("draws a 7px cross on every fourth lattice point, as on the site", () => {
  for (const [plot, width] of [
    [plotFromSeed("callum-grey", "hero"), 590],
    [plotFromSeed("quiet-hours"), 580],
  ] as const) {
    const markup = renderToStaticMarkup(
      createElement(OgFigure, { plot, width, height: 400 }),
    );
    const crosses = [...markup.matchAll(/data-lattice="cross" d="([^"]+)"/g)];
    const expected: string[] = [];
    for (let y = 0; y <= plot.rows; y += 4)
      for (let x = 0; x <= plot.columns; x += 4) expected.push(x + "," + y);
    expect(crosses).toHaveLength(expected.length);
    const scale = width / (plot.columns + 1);
    for (const [, d] of crosses) {
      const [x1, , x2] = d.match(/-?[\d.]+/g)!.map(Number);
      // Arm to arm, in output pixels.
      expect((x2 - x1) * scale).toBeCloseTo(7, 5);
    }
    const dots = markup.match(/data-lattice="dot"/g) ?? [];
    expect(dots.length + crosses.length).toBe(
      (plot.columns + 1) * (plot.rows + 1),
    );
  }
});

it("leaves the headline empty while a title is unapproved", () => {
  expect(
    ogHeadline({ title: "[PLACEHOLDER: Quiet Hours]", placeholder: true }),
  ).toBe("");
  expect(ogHeadline({ title: "Quiet Hours", placeholder: false })).toBe(
    "Quiet Hours",
  );
});
