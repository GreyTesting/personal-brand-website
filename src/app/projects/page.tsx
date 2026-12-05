import { ProjectRow } from "../../components/content";
import { Copy } from "../../components/presentation";
import { indexIntros, projects } from "../../content/catalog";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.projects);

export default function ProjectsPage() {
  return (
    <section className="index-page">
      <div className="index-heading flow">
        <h1>Projects</h1>
        <p className="lede">
          <Copy>{indexIntros.projects}</Copy>
        </p>
      </div>
      <ul role="list" className="row-list">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectRow project={project} heading="h2" />
          </li>
        ))}
      </ul>
    </section>
  );
}
