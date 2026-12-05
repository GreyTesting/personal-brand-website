import { beforeAll, describe, expect, it, vi } from "vitest";

import { constructionLabels } from "../../src/app/about/construction-labels";
import { findValidPlot } from "../../src/lib/plot-search";
import {
  explainPlot,
  plotFromSeed,
  type Plot,
  type PlotKind,
  type Point,
} from "../../src/lib/plot";

const fixtureKinds = [
  ["callum-grey", "hero"],
  ["ledger-of-changes", "detail"],
  ["quiet-hours", "detail"],
  ["paper-trail", "detail"],
  ["token-inspector", "row"],
  ["text-hasher", "row"],
  ["threat-models-for-small-teams", "end"],
  ["boring-infrastructure", "end"],
  ["reading-logs", "end"],
] as const satisfies readonly (readonly [string, PlotKind])[];
const seeds = [
  ...fixtureKinds.map(([seed]) => seed),
  ...Array.from({ length: 2000 }, (_, index) => "item-" + index),
];

function runsFrom(points: readonly Point[]) {
  return points.slice(1).map(([x, y], index) => {
    const start = points[index];
    const dx = x - start[0];
    const dy = y - start[1];
    return {
      dx,
      dy,
      start,
      end: [x, y] as Point,
      distance: Math.hypot(dx, dy),
      steps: Math.max(Math.abs(dx), Math.abs(dy)),
      isDiagonal: dx !== 0 && dy !== 0,
    };
  });
}

function hasClearance(runs: ReturnType<typeof runsFrom>) {
  const [x, y] = runs[0].start;
  const visited = new Set([2 * x + "," + 2 * y]);
  for (const { start, dx, dy, steps } of runs) {
    // Intersections are on lattice points or half-cells. Exclude the start
    // of each run so adjacent runs can share their joint.
    for (let step = 1; step <= steps * 2; step++) {
      const point = [
        2 * start[0] + step * Math.sign(dx),
        2 * start[1] + step * Math.sign(dy),
      ].join(",");
      if (visited.has(point)) return false;
      visited.add(point);
    }
  }
  return true;
}

function measure(plot: Plot) {
  const { columns, rows, points } = plot;
  const runs = runsFrom(points);
  const length = runs.reduce((sum, run) => sum + run.distance, 0);
  const diagonalLength = runs.reduce(
    (sum, run) => sum + (run.isDiagonal ? run.distance : 0),
    0,
  );
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const width = Math.max(...xs) - Math.min(...xs);
  const height = Math.max(...ys) - Math.min(...ys);
  const centre = (axis: 0 | 1) =>
    runs.reduce(
      (sum, run) =>
        sum + (run.distance * (run.start[axis] + run.end[axis])) / 2,
      0,
    ) / length;
  const first = runs[0];
  const last = runs[runs.length - 1];
  const endDistance = Math.hypot(
    last.end[0] - first.start[0],
    last.end[1] - first.start[1],
  );
  const turns = runs.slice(1).map((run, index) => {
    const previous = runs[index];
    // Cosine of the angle between the two directed runs.
    return (
      (run.dx * previous.dx + run.dy * previous.dy) /
      (run.distance * previous.distance)
    );
  });
  return {
    columns,
    rows,
    points,
    runs,
    turns,
    first,
    last,
    length,
    diagonalLength,
    width,
    height,
    centre,
    endDistance,
  };
}

const rules = [
  [
    "R1 keeps a one-cell frame margin",
    ({ columns, rows, points }) =>
      points.every(
        ([x, y]) =>
          Number.isInteger(x) &&
          Number.isInteger(y) &&
          x >= 1 &&
          x < columns &&
          y >= 1 &&
          y < rows,
      ),
  ],
  [
    "R2 turns only 45° or 90°",
    ({ turns }) =>
      turns.every(
        (cosine) =>
          Math.min(Math.abs(cosine), Math.abs(cosine - Math.SQRT1_2)) < 1e-12,
      ),
  ],
  [
    "R3 uses one-cell chamfers and at most one cut of three cells or more",
    ({ runs }) => {
      const diagonals = runs.filter((run) => run.isDiagonal);
      return (
        diagonals.every(
          ({ dx, dy, steps }) => Math.abs(dx) === Math.abs(dy) && steps !== 2,
        ) && diagonals.filter(({ steps }) => steps >= 3).length <= 1
      );
    },
  ],
  [
    "R4 spends at most 30% of the length on diagonals",
    ({ length, diagonalLength }) => diagonalLength <= 0.3 * length,
  ],
  [
    "R5 keeps orthogonal run lengths within their axis limits",
    ({ runs, columns, rows }) =>
      runs
        .filter((run) => !run.isDiagonal)
        .every(
          ({ dx, steps }) =>
            steps >= 2 && steps <= Math.floor(0.75 * (dx ? columns : rows)),
        ),
  ],
  [
    "R6 bounds the number of runs by lattice",
    ({ columns, runs }) =>
      columns === 16
        ? runs.length >= 7 && runs.length <= 13
        : runs.length >= 5 && runs.length <= 11,
  ],
  [
    "R7 clears all non-adjacent runs, including half-cell intersections",
    ({ runs }) => hasClearance(runs),
  ],
  [
    "R8 begins and ends orthogonally with enough separation",
    ({ first, last, endDistance, columns }) =>
      !first.isDiagonal &&
      !last.isDiagonal &&
      last.steps >= 2 &&
      endDistance >= 0.4 * columns,
  ],
  [
    "R9 fills and centres in the lattice",
    ({ width, height, columns, rows, centre }) =>
      width >= 0.6 * (columns - 2) &&
      height >= 0.5 * (rows - 2) &&
      centre(0) >= 0.3 * columns &&
      centre(0) <= 0.7 * columns &&
      centre(1) >= 0.3 * rows &&
      centre(1) <= 0.7 * rows,
  ],
  [
    "R10 stays within the route-length density limits",
    ({ length, columns, rows }) =>
      length >= 1.2 * (columns + rows) && length <= 2.2 * (columns + rows),
  ],
] as const satisfies readonly (readonly [
  string,
  (metrics: ReturnType<typeof measure>) => boolean,
])[];

describe("Plotted route grammar", () => {
  const cases: {
    seed: string;
    kind: PlotKind;
    plot: Plot;
    metrics: ReturnType<typeof measure>;
  }[] = [];

  beforeAll(() => {
    for (const kind of ["hero", "detail"] as const) {
      for (const seed of seeds) {
        const plot = plotFromSeed(seed, kind);
        cases.push({ seed, kind, plot, metrics: measure(plot) });
      }
    }
  });

  it.each(rules)("%s", (_, check) => {
    const violations = cases
      .filter(({ metrics }) => !check(metrics))
      .map(({ kind, seed }) => kind + "/" + seed);
    expect(violations).toEqual([]);
  });

  it("allows no consecutive diagonal runs on either lattice", () => {
    const violations = cases
      .filter(({ metrics: { runs } }) =>
        runs.some(
          (run, index) => run.isDiagonal && runs[index - 1]?.isDiagonal,
        ),
      )
      .map(({ kind, seed }) => kind + "/" + seed);
    expect(violations).toEqual([]);
  });

  it("returns a byte-identical SVG path for each repeated seed and kind", () => {
    expect(
      cases.filter(
        ({ seed, kind, plot }) => plotFromSeed(seed, kind).path !== plot.path,
      ),
    ).toEqual([]);
    const projectPaths = fixtureKinds
      .filter(([, kind]) => kind === "detail")
      .map(([seed, kind]) => plotFromSeed(seed, kind).path);
    expect(new Set(projectPaths).size).toBe(3);
  });

  it("explains the same path for the fixtures and 2,000 generated seeds on both lattices", () => {
    const mismatches = cases
      .filter(
        ({ seed, kind, plot }) => explainPlot(seed, kind).path !== plot.path,
      )
      .map(({ seed, kind }) => kind + "/" + seed);
    expect(mismatches).toEqual([]);
    for (const [seed, kind] of fixtureKinds) {
      const plot = plotFromSeed(seed, kind);
      const explanation = explainPlot(seed, kind);
      const measured = measure(plot);
      expect(explanation.path).toBe(plot.path);
      expect(explanation.effectiveSeed).toBe(plot.effectiveSeed);
      expect(explanation.joints).toEqual(plot.points.slice(1, -1));
      expect(explanation.start).toEqual(measured.first.start);
      expect(explanation.end).toEqual(measured.last.end);
      expect(explanation.bounds).toMatchObject({
        width: measured.width,
        height: measured.height,
      });
      expect(
        Object.values(explanation.counts).reduce(
          (sum, count) => sum + count,
          0,
        ),
      ).toBe(plot.segments);
      expect(explanation.attempt).toBeGreaterThanOrEqual(1);
      expect(explanation.attempt).toBeLessThanOrEqual(explanation.attemptLimit);
    }
  });

  it("reports effective seeds, merged run counts and length to 0.1 unit", () => {
    const inconsistencies = cases.filter(({ seed, plot, metrics }) => {
      const legalSeeds = [
        seed,
        ...Array.from({ length: 8 }, (_, index) => seed + "~" + (index + 1)),
      ];
      const vertices = plot.path.match(/[ML]/g)?.length ?? 0;
      return (
        !legalSeeds.includes(plot.effectiveSeed) ||
        plot.segments !== metrics.runs.length ||
        vertices !== plot.segments + 1 ||
        plot.length.toFixed(1) !== metrics.length.toFixed(1)
      );
    });
    expect(inconsistencies).toEqual([]);
  });

  it("uses the canonical lattice for every kind and plots all fixtures within 200ms", () => {
    const start = performance.now();
    const plots = fixtureKinds.map(([seed, kind]) => ({
      kind,
      plot: plotFromSeed(seed, kind),
    }));
    expect(performance.now() - start).toBeLessThan(200);

    for (const { kind, plot } of plots) {
      expect([plot.columns, plot.rows]).toEqual(
        kind === "hero" ? [16, 9] : [12, 8],
      );
    }
    expect(plotFromSeed("ledger-of-changes", "row")).toEqual(
      plotFromSeed("ledger-of-changes", "detail"),
    );
  });
});

it("numbers every construction run at both desktop sizes for the fixture seeds", () => {
  for (const [seed, kind] of fixtureKinds) {
    const plot = explainPlot(seed, kind);
    for (const width of [384, 480]) {
      const numbers = constructionLabels(plot, width, true)
        .filter((label) => label.numeric)
        .map(({ text }) => Number(text))
        .sort((a, b) => a - b);
      expect(numbers, seed + " at " + width).toEqual(
        plot.runs.map(({ number }) => number),
      );
    }
  }
});

describe("Plotted seed retries", () => {
  it("tries 400 routes per seed and reports the successful suffix", () => {
    const draws: number[] = [];
    const result = findValidPlot("test", "detail", (random) => {
      const draw = random();
      draws.push(draw);
      return draws.length < 3201 ? null : draw;
    });

    expect(result.effectiveSeed).toBe("test~8");
    expect(result.attempt).toBe(1);
    for (let suffix = 1; suffix <= 8; suffix++) {
      const first = findValidPlot("test~" + suffix, "detail", (random) =>
        random(),
      );
      expect(draws[suffix * 400]).toBe(first.value);
    }
  });

  it("fails with the original seed after exhausting the base seed and eight suffixes", () => {
    const rejectRoute = vi.fn(() => null);
    expect(() => findValidPlot("exhausted", "hero", rejectRoute)).toThrow(
      'No valid hero plot for seed "exhausted".',
    );
    expect(rejectRoute).toHaveBeenCalledTimes(3600);
  });
});
