import { EntryList } from "../../components/content";
import { writing } from "../../content/catalog";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.writing);

export default function Page() {
  return (
    <>
      <h1>{pages.writing.title}</h1>
      <EntryList entries={writing} collection="writing" />
    </>
  );
}
