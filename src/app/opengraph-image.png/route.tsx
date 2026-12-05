import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { ownerPlot } from "../../components/figure";
import { plottedPalette } from "../../lib/plotted-palette";
import { site } from "../../lib/site";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export async function GET() {
  const font = await readFile(
    join(process.cwd(), "src/app/assets/hanken-og.ttf"),
  );
  const { background, ink, lattice } = plottedPalette.dark;
  const { columns, rows, path, points } = ownerPlot;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 72px",
        color: ink,
        background,
      }}
    >
      <div
        style={{
          fontFamily: "Hanken Grotesk",
          fontSize: 68,
          fontWeight: 600,
          letterSpacing: -2.4,
        }}
      >
        {site.name}
      </div>
      <svg
        width="590"
        height="350"
        viewBox={["-0.5", "-0.5", columns + 1, rows + 1].join(" ")}
      >
        {Array.from({ length: (columns + 1) * (rows + 1) }, (_, index) => (
          <circle
            key={index}
            cx={index % (columns + 1)}
            cy={Math.floor(index / (columns + 1))}
            r={0.047}
            fill={lattice}
          />
        ))}
        <path d={path} strokeWidth={0.05} fill="none" stroke={ink} />
        {[points[0], points[points.length - 1]].map(([x, y]) => (
          <circle key={x + "," + y} cx={x} cy={y} r={0.085} fill={ink} />
        ))}
      </svg>
    </div>,
    { ...size, fonts: [{ name: "Hanken Grotesk", data: font, weight: 600 }] },
  );
}
