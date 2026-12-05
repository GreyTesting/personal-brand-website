import { WritingRows } from "../../components/content";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.writing);

export default function WritingPage() {
  return (
    <section className="index-page">
      <h1 className="section-title">Writing</h1>
      <WritingRows heading="h2" />
    </section>
  );
}
