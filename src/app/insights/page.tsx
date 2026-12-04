import { EntryList } from "../../components/content";
import { insights } from "../../content/catalog";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.insights);

export default function Page() {
  return (
    <>
      <h1>{pages.insights.title}</h1>
      <EntryList entries={insights} collection="insights" />
    </>
  );
}
