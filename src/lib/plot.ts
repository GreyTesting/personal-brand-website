import { findValidPlot, plotSearchLimits } from "./plot-search";

export type Point = readonly [x: number, y: number];
export type PlotKind = "hero" | "detail" | "row" | "end";

export type Plot = Readonly<{
  effectiveSeed: string;
  columns: number;
  rows: number;
  points: readonly Point[];
  path: string;
  length: number;
  segments: number;
}>;

type Lattice = Readonly<{
  columns: number;
  rows: number;
  minRuns: number;
  maxRuns: number;
}>;

type Run = Readonly<{
  start: Point;
  end: Point;
  direction: number;
  steps: number;
}>;

const hero: Lattice = { columns: 16, rows: 9, minRuns: 7, maxRuns: 13 };
const item: Lattice = { columns: 12, rows: 8, minRuns: 5, maxRuns: 11 };
export const plotLattices = { hero, item } as const;
const frameInset = 1;

const directions: readonly Point[] = [
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
];

function orientation(a: Point, b: Point, c: Point) {
  return Math.sign(
    (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]),
  );
}

function includesPoint(a: Point, b: Point, p: Point) {
  return (
    p[0] >= Math.min(a[0], b[0]) &&
    p[0] <= Math.max(a[0], b[0]) &&
    p[1] >= Math.min(a[1], b[1]) &&
    p[1] <= Math.max(a[1], b[1])
  );
}

function intersects(first: Run, second: Run) {
  const { start: a, end: b } = first;
  const { start: c, end: d } = second;
  const abc = orientation(a, b, c);
  const abd = orientation(a, b, d);
  const cda = orientation(c, d, a);
  const cdb = orientation(c, d, b);
  return (
    (abc * abd < 0 && cda * cdb < 0) ||
    (abc === 0 && includesPoint(a, b, c)) ||
    (abd === 0 && includesPoint(a, b, d)) ||
    (cda === 0 && includesPoint(c, d, a)) ||
    (cdb === 0 && includesPoint(c, d, b))
  );
}

function isDiagonal(direction: number) {
  return direction % 2 === 1;
}

function withinFrame([x, y]: Point, { columns, rows }: Lattice) {
  return (
    x >= frameInset &&
    x <= columns - frameInset &&
    y >= frameInset &&
    y <= rows - frameInset
  );
}

function maxOrthogonalSteps(direction: number, { columns, rows }: Lattice) {
  return Math.floor(0.75 * (directions[direction][0] === 0 ? rows : columns));
}

function canFollow(direction: number, previous: Run | undefined) {
  if (!previous) return !isDiagonal(direction);
  if (isDiagonal(direction) && isDiagonal(previous.direction)) return false;
  const difference = Math.abs(direction - previous.direction);
  const turn = Math.min(difference, 8 - difference);
  return turn === 1 || turn === 2;
}

function canExtend(
  run: Run,
  route: readonly Run[],
  lattice: Lattice,
  hasCut: boolean,
) {
  if (
    !withinFrame(run.start, lattice) ||
    !withinFrame(run.end, lattice) ||
    !canFollow(run.direction, route.at(-1))
  )
    return false;

  if (isDiagonal(run.direction)) {
    if (run.steps !== 1 && (run.steps < 3 || hasCut)) return false;
  } else if (
    run.steps < 2 ||
    run.steps > maxOrthogonalSteps(run.direction, lattice)
  ) {
    return false;
  }

  // Adjacent 45° and 90° runs can only meet at their joint. Non-adjacent runs
  // must avoid both crossing a segment and touching an earlier lattice point.
  return !route.slice(0, -1).some((earlier) => intersects(run, earlier));
}

function candidatesAt(
  start: Point,
  route: readonly Run[],
  lattice: Lattice,
  hasCut: boolean,
  last: boolean,
) {
  return directions.flatMap(([dx, dy], direction) => {
    const diagonal = isDiagonal(direction);
    if ((last && diagonal) || !canFollow(direction, route.at(-1))) return [];
    const maximum = diagonal
      ? Math.min(lattice.columns, lattice.rows) - 2
      : maxOrthogonalSteps(direction, lattice);
    const candidates: Run[] = [];
    for (let steps = diagonal ? 1 : 2; steps <= maximum; steps++) {
      const end: Point = [start[0] + dx * steps, start[1] + dy * steps];
      const run = { start, end, direction, steps };
      if (canExtend(run, route, lattice, hasCut)) candidates.push(run);
    }
    return candidates;
  });
}

function chooseRun(candidates: readonly Run[], random: () => number) {
  // Favour orthogonal runs and use long diagonal cuts sparingly.
  const weights = candidates.map(({ direction, steps }) =>
    !isDiagonal(direction) ? 4 : steps === 1 ? 2 : 1,
  );
  let pick = random() * weights.reduce((sum, weight) => sum + weight, 0);
  for (const [index, candidate] of candidates.entries()) {
    pick -= weights[index];
    if (pick < 0) return candidate;
  }
}

function isCut(run: Run) {
  return isDiagonal(run.direction) && run.steps >= 3;
}

function buildRoute(lattice: Lattice, random: () => number) {
  const { columns, rows, minRuns, maxRuns } = lattice;
  const target = minRuns + Math.floor(random() * (maxRuns - minRuns + 1));
  const route: Run[] = [];
  let point: Point = [
    1 + Math.floor(random() * (columns - 1)),
    1 + Math.floor(random() * (rows - 1)),
  ];
  let hasCut = false;

  while (route.length < target) {
    const candidates = candidatesAt(
      point,
      route,
      lattice,
      hasCut,
      route.length === target - 1,
    );
    if (!candidates.length) break;
    const next = chooseRun(candidates, random);
    if (!next) break;

    route.push(next);
    point = next.end;
    hasCut ||= isCut(next);
  }
  return route;
}

function measureValidRoute(route: readonly Run[], lattice: Lattice) {
  const { columns, rows, minRuns, maxRuns } = lattice;
  if (route.length < minRuns || route.length > maxRuns) return null;

  const first = route[0];
  const last = route[route.length - 1];
  const [startX, startY] = first.start;
  if (
    isDiagonal(last.direction) ||
    Math.hypot(last.end[0] - startX, last.end[1] - startY) < 0.4 * columns
  ) {
    return null;
  }

  let length = 0;
  let diagonalLength = 0;
  let weightedX = 0;
  let weightedY = 0;
  let minX = startX;
  let maxX = startX;
  let minY = startY;
  let maxY = startY;
  let hasCut = false;
  const points: Point[] = [first.start];

  for (const [index, run] of route.entries()) {
    if (!canExtend(run, route.slice(0, index), lattice, hasCut)) return null;
    hasCut ||= isCut(run);
    const diagonal = isDiagonal(run.direction);
    const distance = run.steps * (diagonal ? Math.SQRT2 : 1);
    const [x, y] = run.end;
    length += distance;
    if (diagonal) diagonalLength += distance;
    weightedX += (distance * (run.start[0] + x)) / 2;
    weightedY += (distance * (run.start[1] + y)) / 2;
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
    points.push(run.end);
  }

  const centreX = weightedX / length;
  const centreY = weightedY / length;
  if (
    diagonalLength > 0.3 * length ||
    maxX - minX < 0.6 * (columns - 2) ||
    maxY - minY < 0.5 * (rows - 2) ||
    centreX < 0.3 * columns ||
    centreX > 0.7 * columns ||
    centreY < 0.3 * rows ||
    centreY > 0.7 * rows ||
    length < 1.2 * (columns + rows) ||
    length > 2.2 * (columns + rows)
  )
    return null;

  return {
    points,
    length,
    centroid: [centreX, centreY] as Point,
    bounds: { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY },
  };
}

function generatePlot(seed: string, kind: PlotKind) {
  const lattice = kind === "hero" ? hero : item;
  const { effectiveSeed, attempt, value } = findValidPlot(
    seed,
    kind,
    (random) => {
      const runs = buildRoute(lattice, random);
      const measurements = measureValidRoute(runs, lattice);
      return measurements && { ...measurements, runs };
    },
  );
  const { points, length } = value;
  const path = points
    .map(([x, y], index) => (index === 0 ? "M" : "L") + x + " " + y)
    .join(" ");
  const plot: Plot = {
    effectiveSeed,
    columns: lattice.columns,
    rows: lattice.rows,
    points,
    path,
    length,
    segments: points.length - 1,
  };
  return { plot, attempt, value };
}

export function plotFromSeed(seed: string, kind: PlotKind = "detail"): Plot {
  return generatePlot(seed, kind).plot;
}

export function explainPlot(seed: string, kind: PlotKind = "detail") {
  const {
    plot,
    attempt,
    value: { runs, centroid, bounds },
  } = generatePlot(seed, kind);
  const counts = { straight: 0, chamfer: 0, cut: 0 };
  const explainedRuns = runs.map(({ start, end, direction, steps }, index) => {
    const type = !isDiagonal(direction)
      ? "straight"
      : steps === 1
        ? "chamfer"
        : "cut";
    counts[type]++;
    return { number: index + 1, start, end, steps, type } as const;
  });
  const turns = runs.slice(1).map(({ direction }, index) => {
    const difference = Math.abs(direction - runs[index].direction);
    return Math.min(difference, 8 - difference) * 45;
  });
  return {
    ...plot,
    attempt,
    attemptLimit: plotSearchLimits.attempts,
    runs: explainedRuns,
    joints: plot.points.slice(1, -1),
    start: runs[0].start,
    end: runs[runs.length - 1].end,
    centroid,
    bounds,
    frameInset,
    counts,
    turns,
  };
}

export type PlotExplanation = ReturnType<typeof explainPlot>;
