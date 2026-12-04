import { EntryList } from "../../components/content";
import { tools } from "../../tools/manifest";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.tools);

export default function Page() {
  return (
    <>
      <h1>{pages.tools.title}</h1>
      <EntryList entries={tools} collection="tools" />
    </>
  );
}
