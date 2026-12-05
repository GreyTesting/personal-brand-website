import { ImageResponse } from "next/og";

import { projects } from "../../../../content/catalog";
import { OgFigure, ogFonts, ogSize, readout } from "../../../../lib/og";
import { plotFromSeed } from "../../../../lib/plot";
import { plottedPalette } from "../../../../lib/plotted-palette";
import { site } from "../../../../lib/site";

// Item 13: each project's card is drawn at build time from its own
// canonical detail figure (D-024), so a shared link shows that project.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return new Response(null, { status: 404 });
  const plot = plotFromSeed(project.slug);
  const { background, ink, ink2, rule } = plottedPalette.dark;
  // An image cannot carry the placeholder flag, so a placeholder title is
  // never drawn into it: the card names the figure's seed until the project
  // is approved, and og:title still carries the page title.
  const label = project.placeholder ? project.slug : project.title;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 64px 0 72px",
        color: ink,
        background,
        fontFamily: "Hanken Grotesk",
        fontWeight: 600,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 430,
          height: 450,
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: -0.6 }}>{site.name}</div>
        <div style={{ fontSize: 48, lineHeight: 1.08, letterSpacing: -1.4 }}>
          {label}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", width: 580 }}>
        <OgFigure plot={plot} width={580} height={402} />
        <div
          style={{
            marginTop: 8,
            paddingTop: 10,
            borderTop: "1px solid " + rule,
            color: ink2,
            fontFamily: "Martian Mono",
            fontWeight: 400,
            fontSize: 17,
          }}
        >
          {readout(plot)}
        </div>
      </div>
    </div>,
    { ...ogSize, fonts: await ogFonts() },
  );
}
