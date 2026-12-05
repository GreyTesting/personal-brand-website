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
  const labels: Label[] = [];
  const boxes: Box[] = [];
  const inset = plot.frameInset;
  const frame: Point[] = [
    [inset, inset],
    [plot.columns - inset, inset],
    [plot.columns - inset, plot.rows - inset],
    [inset, plot.rows - inset],
    [inset, inset],
  ];

  function place(
    text: string,
    anchor: Point,
    normal: Point,
    numeric: boolean,
    pen = false,
  ) {
    // Allow for both self-hosted fonts and their metric-adjusted fallbacks.
    const fontSize = numeric ? 13 : 14;
    const halfWidth = (text.length * fontSize * 0.65) / (2 * scale);
    const halfHeight = (fontSize * 1.4) / (2 * scale);
    const reach =
      Math.abs(normal[0]) * halfWidth + Math.abs(normal[1]) * halfHeight;
    const [x, y] = anchor;
    let centreX = x + normal[0] * reach;
    let centreY = y + normal[1] * reach;
    if (pen && normal[0] === 0) {
      centreX = Math.max(
        halfWidth - 0.4,
        Math.min(centreX, plot.columns + 0.4 - halfWidth),
      );
    }
    if (pen && normal[1] === 0) {
      centreY = Math.max(
        halfHeight - 0.4,
        Math.min(centreY, plot.rows + 0.4 - halfHeight),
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
    if (
      box.left < -0.5 ||
      box.right > plot.columns + 0.5 ||
      box.top < -0.5 ||
      box.bottom > plot.rows + 0.5 ||
      boxes.some((other) => overlaps(box, other, clearance)) ||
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
      )
    )
      return false;

    boxes.push(box);
    labels.push({
      text,
      anchor,
      offset: [
        ((centreX - x) * scale) / fontSize,
        ((centreY - y) * scale) / fontSize,
      ],
      numeric,
    });
    return true;
  }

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
    sides.some(({ normal }) =>
      place(
        text,
        [x + (normal[0] * 7.5) / scale, y + (normal[1] * 7.5) / scale],
        normal,
        false,
        true,
      ),
    );
  }

  if (includeRuns) {
    for (const { number, start, end, type } of plot.runs) {
      const x = (start[0] + end[0]) / 2;
      const y = (start[1] + end[1]) / 2;
      const dx = end[0] - start[0];
      const dy = end[1] - start[1];
      const length = Math.hypot(dx, dy);
      const side =
        (x - plot.centroid[0]) * -dy + (y - plot.centroid[1]) * dx < 0 ? -1 : 1;
      const normal: Point = [(-dy * side) / length, (dx * side) / length];
      const straight = type === "straight";
      place(
        straight ? String(number) : type,
        [x + normal[0] * 0.35, y + normal[1] * 0.35],
        normal,
        straight,
      );
    }
  }
  return labels;
}
