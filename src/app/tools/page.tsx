import { ToolRows } from "../../components/content";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";
import { toolPrivacy } from "../../tools/manifest";

export const metadata = pageMetadata(pages.tools);

export default function ToolsPage() {
  return (
    <section className="index-page">
      <div className="index-heading flow">
        <h1>Tools</h1>
        <p className="lede">{toolPrivacy}</p>
      </div>
      <ToolRows heading="h2" />
    </section>
  );
}
