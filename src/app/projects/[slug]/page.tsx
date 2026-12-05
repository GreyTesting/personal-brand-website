import { notFound } from "next/navigation";

import { ProjectRow } from "../../../components/content";
import { PlotFigure } from "../../../components/figure";
import {
  Breadcrumb,
  ContactBlock,
  Copy,
} from "../../../components/presentation";
import { projects, typeLabel } from "../../../content/catalog";
import { pageMetadata } from "../../../lib/metadata";
import { plotFromSeed } from "../../../lib/plot";
import { entryPath, pages, site } from "../../../lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return pageMetadata({
    ...project,
    description: project.summary,
    href: entryPath("projects", project.slug),
    image: {
      href: entryPath("projects", project.slug) + "og.png",
      alt:
        "The plotted figure generated from “" +
        project.slug +
        "”, with " +
        site.name,
    },
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const sections = [
    ["Context", project.context && [project.context]],
    ["Constraints", project.constraints && [project.constraints]],
    ["Approach", project.approach],
    ["Outcome", project.outcome && [project.outcome]],
  ] as const;

  return (
    <>
      <article className="project-detail">
        <Breadcrumb href={pages.projects.href}>Projects</Breadcrumb>
        <PlotFigure
          plot={plotFromSeed(project.slug)}
          kind="detail"
          title={project.title}
          animate
        />
        <div className="project-opening lattice">
          <div className="project-title flow">
            <h1>
              <Copy>{project.title}</Copy>
            </h1>
            <p className="lede">
              <Copy>{project.summary}</Copy>
            </p>
          </div>
          <dl className="fact-sheet">
            <div>
              <dt>Year</dt>
              <dd className="tabular" data-entry-date>
                <Copy>{project.year}</Copy>
              </dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>
                <Copy>{project.role}</Copy>
              </dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{typeLabel(project.type)}</dd>
            </div>
            {project.stack && (
              <div>
                <dt>Stack</dt>
                <dd>
                  <Copy>{project.stack}</Copy>
                </dd>
              </div>
            )}
            {project.links && (
              <div>
                <dt>Links</dt>
                <dd>
                  <ul role="list">
                    {project.links.map((link) =>
                      typeof link === "string" ? (
                        <li key={link}>
                          <Copy>{link}</Copy>
                        </li>
                      ) : (
                        <li key={link.href}>
                          <a className="fact-link" href={link.href}>
                            <Copy>{link.label}</Copy>
                          </a>
                        </li>
                      ),
                    )}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        </div>
        <div className="lattice project-prose">
          <div className="reading">
            {sections.map(
              ([label, paragraphs]) =>
                paragraphs && (
                  <section className="prose-section" key={label}>
                    <h2>{label}</h2>
                    {paragraphs.map((paragraph, index) => (
                      <p key={index}>
                        <Copy>{paragraph}</Copy>
                      </p>
                    ))}
                  </section>
                ),
            )}
          </div>
        </div>
      </article>
      <section className="site-section next-entry">
        <h2 className="section-title">Next project</h2>
        <ProjectRow project={next} />
      </section>
      <ContactBlock />
    </>
  );
}
