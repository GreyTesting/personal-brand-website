import { ProjectRow } from "../../components/content";
import { projects } from "../../content/catalog";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.projects);

export default function ProjectsPage() {
  return (
    <section className="index-page">
      <h1 className="section-title">Projects</h1>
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
