import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.contact);

export default function Page() {
  return (
    <>
      <h1>{pages.contact.title}</h1>
      <p>[PLACEHOLDER: approved contact method]</p>
    </>
  );
}
