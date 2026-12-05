import { Copy } from "../../components/presentation";
import { contact, profile } from "../../content/catalog";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.contact);

export default function ContactPage() {
  return (
    <section className="baseline lattice">
      <div className="text-column flow">
        <h1>Contact</h1>
        <p className="lede">
          <Copy>{contact.line}</Copy>
        </p>
        <p>
          <Copy>{profile.email}</Copy>
        </p>
        <ul role="list" className="contact-profiles">
          {profile.profiles.map((label) => (
            <li key={label}>
              <Copy>{label}</Copy>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
