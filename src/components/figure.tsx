import { useId } from "react";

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

export function PlotFigure({
  plot,
  kind,
  title,
  animate = false,
  interrupted = false,
}: {
  plot: Plot;
  kind: PlotKind;
  title: string;
  animate?: boolean;
  interrupted?: boolean;
}) {
  const pattern = useId();
  const { columns, rows, effectiveSeed } = plot;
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

  return (
    <figure
      className={"plot plot--" + kind}
      data-plot-motion={animate || undefined}
    >
      <svg
        className="plot-drawing"
        role="img"
        aria-label={"Plotted figure generated from the name " + title}
        viewBox={["-0.5", "-0.5", columns + 1, rows + 1].join(" ")}
        width={columns + 1}
        height={rows + 1}
      >
        <defs>
          <pattern
            id={pattern}
            width="4"
            height="4"
            x="-0.5"
            y="-0.5"
            patternUnits="userSpaceOnUse"
          >
            <path
              className="plot-ticks"
              d="M.4 .5h.2M.5 .4v.2"
              vectorEffect="non-scaling-stroke"
            />
            {Array.from({ length: 15 }, (_, index) => {
              const point = index + 1;
              return (
                <circle
                  key={point}
                  className="plot-lattice-dots"
                  cx={(point % 4) + 0.5}
                  cy={Math.floor(point / 4) + 0.5}
                  r="0.047"
                />
              );
            })}
          </pattern>
        </defs>
        <rect
          x="-0.5"
          y="-0.5"
          width={columns + 1}
          height={rows + 1}
          fill={"url(#" + pattern + ")"}
        />
        <path
          className="plot-route"
          d={path}
          vectorEffect="non-scaling-stroke"
        />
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
      <figcaption className="plot-readout data" aria-hidden="true">
        <span className="readout-seed">seed {effectiveSeed}</span>
        <span className="readout-measure">
          <span>{points.length - 1} segments</span> ·{" "}
          <span>length {length.toFixed(1)}&nbsp;u</span>
        </span>
      </figcaption>
    </figure>
  );
}
