import { WritingRows } from "../../components/content";
import { Copy } from "../../components/presentation";
import { indexIntros } from "../../content/catalog";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.writing);

export default function WritingPage() {
  return (
    <section className="index-page">
      <div className="index-heading flow">
        <h1>Writing</h1>
        <p className="lede">
          <Copy>{indexIntros.writing}</Copy>
        </p>
      </div>
      <WritingRows heading="h2" />
    </section>
  );
}
