import { readFile } from "node:fs/promises";
import { join } from "node:path";

import type { Plot } from "./plot";
import { plottedPalette } from "./plotted-palette";

// Open Graph cards are rendered at build time by next/og (already part of
// Next.js): no network, no extra dependency. PNG, because the major
// link-preview crawlers do not accept SVG for og:image.
export const ogSize = { width: 1200, height: 630 };

// Build-only TrueType instances of the shipped fonts (provenance in
// docs/SKILLS.md); satori cannot read WOFF2.
export async function ogFonts() {
  const asset = (name: string) =>
    readFile(join(process.cwd(), "src/app/assets", name));
  return [
    {
      name: "Hanken Grotesk",
      data: await asset("hanken-og.ttf"),
      weight: 600 as const,
    },
    {
      name: "Martian Mono",
      data: await asset("martian-og.ttf"),
      weight: 400 as const,
    },
  ];
}

/** The canonical figure for a plot, drawn as in the site (DESIGN §7.3). */
export function OgFigure({
  plot,
  width,
  height,
}: {
  plot: Plot;
  width: number;
  height: number;
}) {
  const { columns, rows, path, points } = plot;
  const { ink, lattice: latticeColour } = plottedPalette.dark;
  // Output pixels per lattice unit, for marks with fixed pixel sizes.
  const scale = width / (columns + 1);
  const arm = 3.5 / scale;
  const lattice = Array.from(
    { length: (columns + 1) * (rows + 1) },
    (_, index) =>
      [index % (columns + 1), Math.floor(index / (columns + 1))] as const,
  );
  return (
    <svg
      width={String(width)}
      height={String(height)}
      viewBox={["-0.5", "-0.5", columns + 1, rows + 1].join(" ")}
    >
      {lattice.map(([x, y]) =>
        x % 4 === 0 && y % 4 === 0 ? (
          // DESIGN §7.3: every fourth point on both axes is a 7 × 7px cross
          // with 1px strokes; the others are dots.
          <path
            key={x + "," + y}
            data-lattice="cross"
            d={
              "M" +
              (x - arm) +
              " " +
              y +
              "H" +
              (x + arm) +
              "M" +
              x +
              " " +
              (y - arm) +
              "V" +
              (y + arm)
            }
            stroke={latticeColour}
            strokeWidth={1 / scale}
            fill="none"
          />
        ) : (
          <circle
            key={x + "," + y}
            data-lattice="dot"
            cx={x}
            cy={y}
            r={0.047}
            fill={latticeColour}
          />
        ),
      )}
      <path d={path} strokeWidth={0.05} fill="none" stroke={ink} />
      {[points[0], points[points.length - 1]].map(([x, y]) => (
        <circle key={x + "," + y} cx={x} cy={y} r={0.085} fill={ink} />
      ))}
    </svg>
  );
}

/** The readout reports what was drawn (DESIGN §7.5). */
export function readout(plot: Plot) {
  return (
    "seed " +
    plot.effectiveSeed +
    " · " +
    (plot.points.length - 1) +
    " segments · length " +
    plot.length.toFixed(1) +
    " u"
  );
}

/**
 * The card's headline. An image cannot carry the placeholder flag, so an
 * unapproved title is never drawn: the headline position stays empty and
 * og:title carries the page title.
 */
export function ogHeadline(entry: { title: string; placeholder: boolean }) {
  return entry.placeholder ? "" : entry.title;
}
