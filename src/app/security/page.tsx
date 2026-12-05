import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Security",
  description: "How to report a security issue with this site.",
  href: "/security/",
});

export default function SecurityPage() {
  return (
    <article className="baseline lattice">
      <div className="text-column flow">
        <h1>Security</h1>
        <section className="prose-section">
          <h2>Reporting a vulnerability</h2>
          <p>
            Please report security issues privately via GitHub’s “Report a
            vulnerability” feature in Security Advisories for this repository.
          </p>
        </section>
        <section className="prose-section">
          <h2>Scope</h2>
          <p>
            The policy covers the site’s source, build pipeline, headers and
            configuration, and any interactive tools hosted here.
          </p>
        </section>
        <section className="prose-section">
          <h2>Interactive tools</h2>
          <p>Runs entirely in your browser. Nothing is sent or stored.</p>
        </section>
      </div>
    </article>
  );
}
