import { useId, type ReactNode } from "react";

import {
  plotFromSeed,
  type Plot,
  type PlotKind,
  type Point,
} from "../lib/plot";

export const ownerPlot = plotFromSeed("callum-grey", "hero");

function penPoint(point: Point) {
  return "M" + point.join(" ") + "h0";
}

function latticeMarks(columns: number, rows: number) {
  const crosses: Point[] = [];
  const dots: string[] = [];
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= columns; x++) {
      if (x % 4 === 0 && y % 4 === 0) crosses.push([x, y]);
      else dots.push(penPoint([x, y]));
    }
  }
  return { crosses, dots: dots.join("") };
}

export function PlotFigure({
  plot,
  kind,
  title,
  animate = false,
  interrupted = false,
  underlay,
  overlay,
  readout,
}: {
  plot: Plot;
  kind: PlotKind;
  title: string;
  animate?: boolean;
  interrupted?: boolean;
  underlay?: ReactNode;
  overlay?: ReactNode;
  readout?: ReactNode;
}) {
  const tick = useId();
  const { columns, rows, effectiveSeed } = plot;
  const { crosses, dots } = latticeMarks(columns, rows);
  const points = interrupted ? plot.points.slice(0, 3) : plot.points;
  const path = interrupted
    ? points
        .map((point, index) => (index ? "L" : "M") + point.join(" "))
        .join(" ")
    : plot.path;
  const length = interrupted
    ? points
        .slice(1)
        .reduce(
          (total, [x, y], index) =>
            total + Math.hypot(x - points[index][0], y - points[index][1]),
          0,
        )
    : plot.length;

  const drawing = (
    <svg
      className="plot-drawing"
      role="img"
      aria-label={"Plotted figure generated from the name " + title}
      viewBox={["-0.5", "-0.5", columns + 1, rows + 1].join(" ")}
      width={columns + 1}
      height={rows + 1}
    >
      <defs>
        <marker
          id={tick}
          markerWidth="7"
          markerHeight="7"
          refX="3.5"
          refY="3.5"
          orient="0"
          markerUnits="strokeWidth"
        >
          <path className="plot-ticks" d="M0 3.5H7M3.5 0V7" />
        </marker>
      </defs>
      {crosses.map((point) => (
        <path
          key={point.join(" ")}
          d={penPoint(point)}
          stroke="none"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          markerStart={"url(#" + tick + ")"}
        />
      ))}
      <path
        className="plot-lattice-dots"
        d={dots}
        vectorEffect="non-scaling-stroke"
      />
      {underlay}
      <path className="plot-route" d={path} vectorEffect="non-scaling-stroke" />
      <path
        className="plot-pen plot-start"
        d={penPoint(points[0])}
        vectorEffect="non-scaling-stroke"
      />
      <path
        className="plot-pen plot-end"
        d={penPoint(points[points.length - 1])}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );

  return (
    <figure
      className={"plot plot--" + kind}
      data-plot-motion={animate || undefined}
    >
      {overlay ? (
        <div className="plot-stage">
          {drawing}
          {overlay}
        </div>
      ) : (
        drawing
      )}
      <figcaption className="plot-readout data" aria-hidden="true">
        <span className="readout-seed">seed {effectiveSeed}</span>
        <span className="readout-measure">
          {/* Number–unit groups never split; the separator never ends a
              line (§7.5): it is glued to the measure after it. */}
          <span>{points.length - 1}&nbsp;segments</span>{" "}
          <span className="readout-separator">·&nbsp;</span>
          <span>length {length.toFixed(1)}&nbsp;u</span>
        </span>
        {readout}
      </figcaption>
    </figure>
  );
}
