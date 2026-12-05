import Link from "next/link";

import { Copy } from "../../components/presentation";
import { experience } from "../../content/catalog";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";

export const metadata = pageMetadata(pages.experience);

export default function ExperiencePage() {
  return (
    <article className="index-page">
      <h1 className="section-title">Experience</h1>
      <div className="experience-sequence" data-sequence>
        <svg
          className="sequence-drawing"
          role="img"
          aria-label="Plotted sequence of the experience entries"
        >
          <path vectorEffect="non-scaling-stroke" />
        </svg>
        <ol role="list" className="experience-entries">
          {experience.map((entry) => (
            <li key={entry.slug} id={entry.slug} className="experience-entry">
              <h2>
                <span
                  className="sequence-baseline"
                  data-sequence-baseline
                  aria-hidden="true"
                >
                  <span
                    className="sequence-dot"
                    data-draft={entry.placeholder || undefined}
                  />
                </span>
                <Copy>{entry.title}</Copy>
              </h2>
              <p className="secondary">
                <Copy>{entry.organisation}</Copy>
              </p>
              <p className="small tabular secondary" data-entry-date>
                <Copy>{entry.dates}</Copy>
              </p>
              <p>
                <Copy>{entry.summary}</Copy>
              </p>
              <ul className="highlights">
                {entry.highlights.map((highlight, index) => (
                  <li key={index}>
                    <Copy>{highlight}</Copy>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
      <Link className="action-link" href={pages.projects.href} prefetch={false}>
        Next: Projects
      </Link>
    </article>
  );
}
