import { PlotFigure } from "../../components/figure";
import { explainPlot } from "../../lib/plot";
import { site } from "../../lib/site";
import { constructionLabels } from "./construction-labels";

const plot = explainPlot("callum-grey", "hero");

function percent(value: number, extent: number) {
  return ((100 * value) / extent).toFixed(6) + "%";
}

// DESIGN §7.3: a stacked pen label ("pen" / "down") is right- or
// left-aligned to its dot. Its lines align on the edge of the placed box
// nearest the dot (0.58em per character, as in construction-labels.ts).
function stackAlign(text: string, offsetX: number) {
  if (!text.includes("\n") || offsetX === 0) return "middle";
  return offsetX < 0 ? "end" : "start";
}

function stackX(text: string, offsetX: number) {
  const halfWidth =
    (Math.max(...text.split("\n").map((line) => line.length)) * 0.58) / 2;
  const align = stackAlign(text, offsetX);
  return align === "end"
    ? offsetX + halfWidth
    : align === "start"
      ? offsetX - halfWidth
      : offsetX;
}

function ConstructionMarks() {
  const { columns, rows, joints } = plot;
  const x = (value: number) => percent(value + 0.5, columns + 1);
  const y = (value: number) => percent(value + 0.5, rows + 1);
  return (
    <svg
      id="about-construction-marks"
      className="construction-marks"
      aria-hidden="true"
      focusable="false"
    >
      {joints.map(([column, row]) => (
        <svg
          key={column + "," + row}
          className="construction-anchor"
          x={x(column)}
          y={y(row)}
          width="1"
          height="1"
        >
          <rect
            className="construction-line"
            x="-2.5"
            y="-2.5"
            width="5"
            height="5"
          />
        </svg>
      ))}
      {(
        [
          ["mobile", 320, false],
          ["compact", 384, true],
          ["wide", 480, true],
        ] as const
      ).map(([name, width, includeRuns]) => (
        <g
          key={name}
          className={"construction-labels construction-labels--" + name}
        >
          {constructionLabels(plot, width, includeRuns).map(
            ({ text, anchor, offset, numeric }, index) => (
              <svg
                key={index}
                className="construction-anchor"
                x={x(anchor[0])}
                y={y(anchor[1])}
                width="1"
                height="1"
              >
                <text
                  className={numeric ? "data" : "small"}
                  x={offset[0].toFixed(4) + "em"}
                  y={offset[1].toFixed(4) + "em"}
                  textAnchor={stackAlign(text, offset[0])}
                  dominantBaseline="central"
                >
                  {text.includes("\n")
                    ? text.split("\n").map((line, row, lines) => (
                        <tspan
                          key={row}
                          x={stackX(text, offset[0]).toFixed(4) + "em"}
                          y={
                            (
                              offset[1] +
                              (row - (lines.length - 1) / 2) * 1.4
                            ).toFixed(4) + "em"
                          }
                        >
                          {row < lines.length - 1 ? line + " " : line}
                        </tspan>
                      ))
                    : text}
                </text>
              </svg>
            ),
          )}
        </g>
      ))}
    </svg>
  );
}

const {
  attempt,
  attemptLimit,
  bounds,
  counts,
  end,
  frameInset,
  runs,
  start,
  turns,
} = plot;
const runCount = runs.length + " runs";
const attemptCount = attempt + " of " + attemptLimit;
const boundsSize = bounds.width + " × " + bounds.height;
// §7.5: the readout's number–unit groups never split.
const readoutAttempt = attempt + "\u00a0of\u00a0" + attemptLimit;
const readoutBounds = bounds.width + "\u00a0×\u00a0" + bounds.height;
const chamfers = runs
  .filter(({ type }) => type === "chamfer")
  .map(({ number }) => number);
const cuts = runs
  .filter(({ type }) => type === "cut")
  .map(({ number }) => number);

function runNumbers(numbers: number[]) {
  return numbers.length === 1
    ? "run " + numbers[0]
    : "runs " + numbers.join(" and ");
}

// F11b variant B (D-034): About always shows the owner's figure as a working
// drawing. Every value comes from explainPlot at build time.
export function AboutConstruction() {
  return (
    <div className="plot about-construction">
      <PlotFigure
        plot={plot}
        kind="hero"
        title={site.name}
        animate
        underlay={
          <rect
            id="about-construction-frame"
            className="construction-line construction-frame"
            aria-hidden="true"
            x="0"
            y="0"
            width={plot.columns}
            height={plot.rows}
            vectorEffect="non-scaling-stroke"
          />
        }
        overlay={<ConstructionMarks />}
        readout={
          <div id="about-construction-readout" className="construction-readout">
            {/* Two lines when they fit; otherwise four, with no separators
                (DESIGN §7.3, P01 PR #24 C1). */}
            <div className="construction-readout-line">
              <span>attempt {readoutAttempt}</span>
              <span className="construction-separator">·</span>
              <span>bounding box {readoutBounds}</span>
            </div>
            <div className="construction-readout-line">
              <span>{runs.length}&nbsp;runs:</span>
              <span>
                {counts.straight}&nbsp;straight, {counts.chamfer}&nbsp;
                {counts.chamfer === 1 ? "chamfer" : "chamfers"}, {counts.cut}
                &nbsp;{counts.cut === 1 ? "cut" : "cuts"}
              </span>
            </div>
          </div>
        }
      />
      <section
        id="about-construction-notes"
        className="construction-notes"
        aria-labelledby="about-construction-heading"
      >
        <h3 id="about-construction-heading">How this figure was built</h3>
        <ul className="highlights">
          <li>
            Starts at column {start[0]}, row {start[1]} and ends at column{" "}
            {end[0]}, row {end[1]}.
          </li>
          <li>
            {runCount} in drawing order, with {counts.straight} straight.{" "}
            {chamfers.length
              ? "One-cell " +
                (chamfers.length === 1 ? "chamfer at " : "chamfers at ") +
                runNumbers(chamfers) +
                "."
              : "No one-cell chamfers."}{" "}
            {cuts.length
              ? "Long\u00a0cut at " + runNumbers(cuts) + "."
              : "No long\u00a0cut."}
          </li>
          <li>
            Turns are{" "}
            {[...new Set(turns)]
              .sort((a, b) => a - b)
              .map((angle) => angle + "°")
              .join(" or ")}
            .
          </li>
          <li>
            Stays at least {frameInset} cell inside the lattice edge. The route
            spans {bounds.width} columns and {bounds.height} rows.
          </li>
          <li>
            Passed the rules on attempt {attemptCount} for the seed{" "}
            <span className="construction-seed">{plot.effectiveSeed}</span>.
          </li>
        </ul>
      </section>
    </div>
  );
}
