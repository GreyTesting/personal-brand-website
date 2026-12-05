import { ImageResponse } from "next/og";

import { ownerPlot } from "../../components/figure";
import { OgFigure, ogFonts, ogSize } from "../../lib/og";
import { plottedPalette } from "../../lib/plotted-palette";
import { site } from "../../lib/site";

export const dynamic = "force-static";

export async function GET() {
  const { background, ink } = plottedPalette.dark;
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
      <OgFigure plot={ownerPlot} width={590} height={350} />
    </div>,
    { ...ogSize, fonts: await ogFonts() },
  );
}
