import Link from "next/link";

import { ownerPlot } from "../../components/figure";
import { Copy } from "../../components/presentation";
import {
  aboutApproach,
  figureMethod,
  figureProvenance,
  securityThinking,
} from "../../content/about";
import { profile } from "../../content/catalog";
import { pageMetadata } from "../../lib/metadata";
import { pages } from "../../lib/site";
import { AboutConstruction } from "./construction";
import "./construction.css";

export const metadata = pageMetadata(pages.about);

export default function AboutPage() {
  return (
    <article className="about-page lattice">
      <div className="about-intro flow">
        <h1>About</h1>
        <p className="lede">
          <Copy>{profile.roleLine}</Copy>
        </p>
        <p>
          <Copy>{profile.currentFocus}</Copy>
        </p>
      </div>
      <div className="about-body reading">
        <section className="prose-section" aria-labelledby="approach">
          <h2 id="approach">Approach</h2>
          {aboutApproach.map((paragraph) => (
            <p key={paragraph}>
              <Copy>{paragraph}</Copy>
            </p>
          ))}
        </section>
        <section className="prose-section" aria-labelledby="security-thinking">
          <h2 id="security-thinking">Security thinking</h2>
          <p>
            <Copy>{securityThinking.intro}</Copy>
          </p>
          <p data-security-method>
            {securityThinking.method}
            <Link className="inline-target" href="/security/" prefetch={false}>
              Security
            </Link>{" "}
            page.
          </p>
          <p>
            <Copy>{securityThinking.outro}</Copy>
          </p>
        </section>
      </div>
      <section className="about-method lattice" aria-labelledby="figure-method">
        <h2 id="figure-method">How the figures are made</h2>
        <AboutConstruction onRequest={process.env.F11B_CONSTRUCTION !== "B"} />
        <div className="about-method-copy prose-section reading">
          <p>{figureMethod}</p>
          <p>{figureProvenance(ownerPlot.effectiveSeed)}</p>
        </div>
      </section>
      <Link
        className="about-next action-link"
        href={pages.experience.href}
        prefetch={false}
      >
        Next: Experience
      </Link>
    </article>
  );
}
