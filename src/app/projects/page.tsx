import { EntryList } from "../../components/content";
import { projects } from "../../content/catalog";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.projects);

export default function Page() {
  return (
    <>
      <h1>{pages.projects.title}</h1>
      <EntryList entries={projects} collection="projects" />
    </>
  );
}
