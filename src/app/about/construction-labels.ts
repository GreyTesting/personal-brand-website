import type { PlotExplanation, Point } from "../../lib/plot";

type Label = {
  text: string;
  anchor: Point;
  offset: Point;
  numeric: boolean;
};

type Box = { left: number; right: number; top: number; bottom: number };
type RouteBox = Box & {
  minSum: number;
  maxSum: number;
  minDiff: number;
  maxDiff: number;
};
type Placement = { label: Label; box: RouteBox };

function overlaps(a: Box, b: Box, gap: number) {
  return (
    a.left < b.right + gap &&
    a.right > b.left - gap &&
    a.top < b.bottom + gap &&
    a.bottom > b.top - gap
  );
}

function crossesBox(start: Point, end: Point, box: RouteBox, gap: number) {
  let enter = 0;
  let exit = 1;
  const [x, y] = start;
  const [endX, endY] = end;
  const diagonalGap = gap * Math.SQRT2;
  for (const [from, to, min, max] of [
    [x, endX, box.left - gap, box.right + gap],
    [y, endY, box.top - gap, box.bottom + gap],
    [x + y, endX + endY, box.minSum - diagonalGap, box.maxSum + diagonalGap],
    [x - y, endX - endY, box.minDiff - diagonalGap, box.maxDiff + diagonalGap],
  ]) {
    const delta = to - from;
    if (delta === 0) {
      if (from < min || from > max) return false;
      continue;
    }
    const near = (min - from) / delta;
    const far = (max - from) / delta;
    enter = Math.max(enter, Math.min(near, far));
    exit = Math.min(exit, Math.max(near, far));
    if (enter > exit) return false;
  }
  return true;
}

export function constructionLabels(
  plot: PlotExplanation,
  minimumWidth: number,
  includeRuns: boolean,
) {
  const scale = minimumWidth / (plot.columns + 1);
  const clearance = 4 / scale;
  const crosses: Point[] = [];
  for (let y = 0; y <= plot.rows; y += 4)
    for (let x = 0; x <= plot.columns; x += 4) crosses.push([x, y]);
  const frame: Point[] = [
    [0, 0],
    [plot.columns, 0],
    [plot.columns, plot.rows],
    [0, plot.rows],
    [0, 0],
  ];

  function candidate(
    text: string,
    anchor: Point,
    normal: Point,
    numeric: boolean,
    pen = false,
    outsideFrame = false,
  ): Placement | undefined {
    // Allow for both self-hosted fonts and their metric-adjusted fallbacks.
    const fontSize = numeric ? 13 : 14;
    // Martian Mono advances 0.65em; Hanken measures 0.548em for "pen down"
    // at 14px, so 0.58em leaves room for its metric-adjusted fallback.
    const advance = numeric ? 0.65 : 0.58;
    // A label may stack on two lines ("pen\ndown") when one won't fit.
    const lines = text.split("\n");
    const longest = Math.max(...lines.map((line) => line.length));
    const halfWidth = (longest * fontSize * advance) / (2 * scale);
    const halfHeight = (lines.length * fontSize * 1.4) / (2 * scale);
    const reach =
      Math.abs(normal[0]) * halfWidth + Math.abs(normal[1]) * halfHeight;
    const [x, y] = anchor;
    let centreX = x + normal[0] * reach;
    let centreY = y + normal[1] * reach;
    const edgeGap = 2 / scale;
    if (pen && normal[0] === 0) {
      centreX = Math.max(
        halfWidth + edgeGap,
        Math.min(centreX, plot.columns - edgeGap - halfWidth),
      );
    }
    if (pen && normal[1] === 0) {
      centreY = Math.max(
        halfHeight + edgeGap,
        Math.min(centreY, plot.rows - edgeGap - halfHeight),
      );
    }
    // At larger widths the text box in lattice units contracts towards its
    // anchor. Check the envelope that contains it over the whole range.
    const box = {
      left: Math.min(x, centreX - halfWidth),
      right: Math.max(x, centreX + halfWidth),
      top: Math.min(y, centreY - halfHeight),
      bottom: Math.max(y, centreY + halfHeight),
      minSum: Math.min(x + y, centreX + centreY - halfWidth - halfHeight),
      maxSum: Math.max(x + y, centreX + centreY + halfWidth + halfHeight),
      minDiff: Math.min(x - y, centreX - centreY - halfWidth - halfHeight),
      maxDiff: Math.max(x - y, centreX - centreY + halfWidth + halfHeight),
    };
    const marginRoom = outsideFrame ? 16 / scale : 0;
    if (
      box.left < -0.5 - marginRoom ||
      box.right > plot.columns + 0.5 + marginRoom ||
      box.top < -0.5 - marginRoom ||
      box.bottom > plot.rows + 0.5 + marginRoom ||
      frame
        .slice(1)
        .some((end, index) =>
          crossesBox(frame[index], end, box, 1.5 / scale),
        ) ||
      plot.runs.some(({ start, end }) =>
        crossesBox(start, end, box, 4.75 / scale),
      ) ||
      [plot.start, plot.end].some((point) =>
        crossesBox(point, point, box, 7 / scale),
      ) ||
      // P01: a label never sits on a lattice cross (7 × 7px, every fourth
      // point).
      crosses.some((point) => crossesBox(point, point, box, 4.5 / scale))
    )
      return;

    return {
      box,
      label: {
        text,
        anchor,
        offset: [
          ((centreX - x) * scale) / fontSize,
          ((centreY - y) * scale) / fontSize,
        ],
        numeric,
      },
    };
  }

  const choices: Placement[][] = [];
  for (const [text, point] of [
    ["pen down", plot.start],
    ["pen up", plot.end],
  ] as const) {
    const [x, y] = point;
    const sides = [
      { normal: [-1, 0] as Point, space: x + 0.5 },
      { normal: [1, 0] as Point, space: plot.columns + 0.5 - x },
      { normal: [0, -1] as Point, space: y + 0.5 },
      { normal: [0, 1] as Point, space: plot.rows + 0.5 - y },
    ].sort((a, b) => b.space - a.space);
    const nearby = sides.flatMap(({ normal: [dx, dy] }) =>
      [0, -0.75, 0.75].map((shift) =>
        candidate(
          text,
          [
            x + (dx * 7.5) / scale - dy * shift,
            y + (dy * 7.5) / scale + dx * shift,
          ],
          [dx, dy],
          false,
          true,
        ),
      ),
    );
    // P01 (PR #24, C3): a pen label stays inside the drawing at every size.
    // If the first positions are blocked, slide along each side of the dot
    // in quarter cells and take the clear position nearest the dot.
    const steps = Array.from({ length: 17 }, (_, index) => index / 4);
    const slide = (label: string) =>
      sides
        .flatMap(({ normal: [dx, dy] }) =>
          steps.flatMap((along) =>
            [-1, 1].map((sign) => {
              const anchor: Point = [
                x + (dx * 7.5) / scale - dy * along * sign,
                y + (dy * 7.5) / scale + dx * along * sign,
              ];
              return { anchor, normal: [dx, dy] as Point, along };
            }),
          ),
        )
        .sort((a, b) => a.along - b.along)
        .map(({ anchor, normal }) =>
          candidate(label, anchor, normal, false, true),
        );
    // Last resort before dropping a pen label: the same positions with the
    // two words stacked, which fits the narrow drawings.
    choices.push(
      [...nearby, ...slide(text), ...slide(text.replace(" ", "\n"))].filter(
        (placement) => placement !== undefined,
      ),
    );
  }

  if (includeRuns) {
    for (const { number, start, end, type } of plot.runs) {
      const dx = end[0] - start[0];
      const dy = end[1] - start[1];
      const length = Math.hypot(dx, dy);
      const x = (start[0] + end[0]) / 2;
      const y = (start[1] + end[1]) / 2;
      const side =
        (x - plot.centroid[0]) * -dy + (y - plot.centroid[1]) * dx < 0 ? -1 : 1;
      // 0.2 lets a run one cell in from the frame keep its number in the
      // strip between them at wide sizes (P01), before the outside margin.
      const offsets = [0.35, 0.55, Math.SQRT1_2, 0.95, 0.2];
      const runChoices = offsets.flatMap((distance) =>
        [0.5, 0.25, 0.75].flatMap((fraction) =>
          [side, -side].map((sign) => {
            const normal: Point = [(-dy * sign) / length, (dx * sign) / length];
            return candidate(
              String(number),
              [
                start[0] + dx * fraction + normal[0] * distance,
                start[1] + dy * fraction + normal[1] * distance,
              ],
              normal,
              true,
            );
          }),
        ),
      );
      if (type === "chamfer") {
        // A diagonal chamfer has two lattice corners it skips.
        for (const corner of [
          [start[0], end[1]],
          [end[0], start[1]],
        ] as const) {
          const normal: Point = [
            (corner[0] - x) * Math.SQRT2,
            (corner[1] - y) * Math.SQRT2,
          ];
          runChoices.push(candidate(String(number), corner, normal, true));
        }
      }
      // A run beside the frame can use the margin when both inboard sides
      // are occupied, keeping the label aligned with the run.
      const frameGap = 2 / scale;
      for (const fraction of [0.5, 0.25, 0.75]) {
        const column = start[0] + dx * fraction;
        const row = start[1] + dy * fraction;
        for (const { distance, anchor, normal } of [
          { distance: column, anchor: [-frameGap, row], normal: [-1, 0] },
          {
            distance: plot.columns - column,
            anchor: [plot.columns + frameGap, row],
            normal: [1, 0],
          },
          { distance: row, anchor: [column, -frameGap], normal: [0, -1] },
          {
            distance: plot.rows - row,
            anchor: [column, plot.rows + frameGap],
            normal: [0, 1],
          },
        ] as const) {
          if (distance <= 1.5)
            runChoices.push(
              candidate(String(number), anchor, normal, true, false, true),
            );
        }
      }
      choices.push(runChoices.filter((placement) => placement !== undefined));
    }
  }

  // Solve the tightest placements first so an easy label doesn't take the
  // only clear position available to a neighbouring label.
  let remainingSearch = 10_000;
  function findLayout(options: Placement[][]): Placement[] | undefined {
    if (options.length === 0) return [];
    if (--remainingSearch < 0) return;
    const [tightest, ...rest] = options.toSorted((a, b) => a.length - b.length);
    for (const placement of tightest) {
      const remaining = rest.map((group) =>
        group.filter((next) => !overlaps(placement.box, next.box, clearance)),
      );
      if (remaining.some((group) => group.length === 0)) continue;
      const layout = findLayout(remaining);
      if (layout) return [placement, ...layout];
    }
  }

  const layout = findLayout(choices);
  if (layout) return layout.map(({ label }) => label);

  // Leave only the placements that satisfy clearance if a seed cannot be
  // fully annotated at this size. The text alternative covers the full route.
  const available: Placement[] = [];
  for (const group of choices) {
    const placement = group.find((next) =>
      available.every((earlier) => !overlaps(earlier.box, next.box, clearance)),
    );
    if (placement) available.push(placement);
  }
  return available.map(({ label }) => label);
}
