import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.about);

export default function Page() {
  return (
    <>
      <h1>{pages.about.title}</h1>
      <p>[PLACEHOLDER: approved biography]</p>
    </>
  );
}
