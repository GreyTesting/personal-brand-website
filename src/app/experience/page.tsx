import { EntryList } from "../../components/content";
import { experience } from "../../content/catalog";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.experience);

export default function Page() {
  return (
    <>
      <h1>{pages.experience.title}</h1>
      <EntryList entries={experience} />
    </>
  );
}
