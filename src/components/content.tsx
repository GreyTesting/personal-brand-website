import Link from "next/link";

import { writing, type Project } from "../content/catalog";
import { plotFromSeed } from "../lib/plot";
import { entryPath } from "../lib/site";
import { tools, toolPrivacy } from "../tools/manifest";
import { PlotFigure } from "./figure";
import { Copy } from "./presentation";

export function ProjectRow({
  project,
  heading: Heading = "h3",
}: {
  project: Project;
  heading?: "h2" | "h3";
}) {
  return (
    <div className="entry-row lattice">
      <div className="row-copy">
        <Heading>
          <Link
            className="row-link"
            href={entryPath("projects", project.slug)}
            prefetch={false}
          >
            <Copy>{project.title}</Copy>
          </Link>
        </Heading>
        <p className="secondary">
          <Copy>{project.summary}</Copy>
        </p>
        <ul role="list" className="project-meta small secondary">
          <li className="tabular" data-entry-date>
            <Copy>{project.year}</Copy>
          </li>
          <li>
            <Copy>{project.role}</Copy>
          </li>
          <li>{project.type}</li>
        </ul>
      </div>
      <div className="row-figure">
        <PlotFigure
          plot={plotFromSeed(project.slug, "row")}
          kind="row"
          title={project.title}
        />
      </div>
    </div>
  );
}

export function WritingRows({
  heading: Heading = "h3",
}: {
  heading?: "h2" | "h3";
}) {
  return (
    <ul role="list" className="row-list">
      {writing.map((entry) => (
        <li className="writing-row lattice" key={entry.slug}>
          <span
            className="writing-date tabular secondary small"
            data-entry-date
          >
            <Copy>{entry.date}</Copy>
          </span>
          <div className="writing-copy">
            <Heading>
              <Link
                className="row-link"
                href={entryPath("writing", entry.slug)}
                prefetch={false}
              >
                <Copy>{entry.title}</Copy>
              </Link>
            </Heading>
            <p className="secondary">
              <Copy>{entry.summary}</Copy>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ToolRows({
  heading: Heading = "h3",
}: {
  heading?: "h2" | "h3";
}) {
  return (
    <ul role="list" className="row-list">
      {tools.map((tool) => (
        <li className="entry-row lattice" key={tool.slug}>
          <div className="row-copy">
            <Heading>
              {tool.status === "available" ? (
                <Link
                  className="row-link"
                  href={entryPath("tools", tool.slug)}
                  prefetch={false}
                >
                  {tool.title}
                </Link>
              ) : (
                <Copy>{tool.title}</Copy>
              )}
            </Heading>
            <p className="secondary">
              <Copy>{tool.summary}</Copy>
            </p>
            <p className="small secondary">{toolPrivacy}</p>
          </div>
          <div className="row-figure">
            <PlotFigure
              plot={plotFromSeed(tool.slug, "row")}
              kind="row"
              title={tool.title}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
