import { pageMetadata } from "../lib/metadata";
import { pages, site } from "../lib/site";

export const metadata = pageMetadata(pages.home);

export default function Home() {
  return (
    <>
      <h1>{site.name}</h1>
      <p>[PLACEHOLDER: approved home introduction]</p>
    </>
  );
}
