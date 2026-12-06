import Link from "next/link";

import { ProjectRow, WritingRows } from "../components/content";
import { ownerPlot, PlotFigure } from "../components/figure";
import { ContactBlock, Copy } from "../components/presentation";
import { profile, projects } from "../content/catalog";
import { pageMetadata } from "../lib/metadata";
import { entryPath, pages, site } from "../lib/site";
import { decodeToken } from "../tools/decode-token";
import { tools } from "../tools/manifest";
import { sampleToken } from "../tools/sample-token";
import { TokenOutput } from "../tools/token-output";

export const metadata = pageMetadata(pages.home);
// The static page states expiry at build time until it reads the reader’s
// clock on hydration.
const builtAt = Date.now();

export default function Home() {
  const token = tools[0];
  return (
    <>
      <section className="opening lattice">
        <div className="opening-copy">
          <h1>{site.name}</h1>
          <p className="lede">
            <Copy>{profile.roleLine}</Copy>
          </p>
          <p>
            <Copy>{profile.intro}</Copy>
          </p>
        </div>
        <PlotFigure plot={ownerPlot} kind="hero" title={site.name} animate />
      </section>
      <section className="site-section" aria-labelledby="selected-projects">
        <h2 id="selected-projects" className="section-title">
          Selected projects
        </h2>
        <ul role="list" className="row-list">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
      </section>
      <section className="site-section" aria-labelledby="selected-tools">
        <h2 id="selected-tools" className="section-title">
          Tools
        </h2>
        <div className="tool-preview lattice">
          <div className="row-copy">
            <h3>{token.title}</h3>
            <p className="secondary">{token.summary}</p>
            <Link
              className="action-link"
              href={entryPath("tools", token.slug)}
              prefetch={false}
            >
              Open the token inspector
            </Link>
          </div>
          <TokenOutput
            result={decodeToken(sampleToken())}
            at={builtAt}
            deviceClock
            prefix="preview"
            heading="h3"
            notesLast
          />
        </div>
      </section>
      <section className="site-section" aria-labelledby="selected-writing">
        <h2 id="selected-writing" className="section-title">
          Writing
        </h2>
        <WritingRows />
      </section>
      <ContactBlock />
    </>
  );
}
