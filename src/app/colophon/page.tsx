import { Copy } from "../../components/presentation";
import { pageMetadata } from "../../lib/metadata";
import { plotLattices } from "../../lib/plot";
import { plotSearchLimits } from "../../lib/plot-search";

export const metadata = pageMetadata({
  title: "Colophon",
  description:
    "Typefaces and the figure generator used on Callum Grey’s website.",
  href: "/colophon/",
  placeholder: true,
});

export default function ColophonPage() {
  const { hero, item } = plotLattices;
  const { attempts, suffixes } = plotSearchLimits;
  return (
    <article className="baseline lattice">
      <div className="text-column flow">
        <h1>Colophon</h1>
        <h2>Design and implementation</h2>
        <section className="prose-section">
          <h3>Typefaces</h3>
          <dl className="font-list">
            <div>
              <dt>Hanken Grotesk</dt>
              <dd>
                Version 3.013.{" "}
                <a
                  className="inline-target"
                  href="/fonts/hanken-grotesk-OFL.txt"
                >
                  SIL Open Font License 1.1
                </a>
              </dd>
            </div>
            <div>
              <dt>Martian Mono</dt>
              <dd>
                Version 1.000.{" "}
                <a className="inline-target" href="/fonts/martian-mono-OFL.txt">
                  SIL Open Font License 1.1
                </a>
              </dd>
            </div>
          </dl>
        </section>
        <section className="prose-section" aria-labelledby="figures">
          <h3 id="figures">Figures</h3>
          <p>
            The figures are generated at build time as inline SVG by a
            deterministic routine in the site’s source. A figure’s seed is the
            slug of the page it belongs to. The seed is hashed with FNV-1a over
            its UTF-16 code units and drives a Mulberry32 pseudo-random
            generator. That generator plots a route on a lattice of{" "}
            {hero.columns} × {hero.rows} cells for the home figure and{" "}
            {item.columns} × {item.rows} for the others. Each route must pass
            ten published rules (DESIGN.md §7.2,{" "}
            <Copy>[PLACEHOLDER: repository URL]</Copy>):
          </p>
          <ul className="highlights">
            <li>it keeps a one-cell margin;</li>
            <li>it turns only by 45° or 90°;</li>
            <li>
              diagonals appear only as single-cell chamfers or one longer cut,
              each between straight runs;
            </li>
            <li>it never touches or crosses itself;</li>
            <li>it stays within set limits on balance, density and length.</li>
          </ul>
          <p>
            The generator tries up to {attempts} routes for a seed. If none
            passes, it tries <code className="data">seed~1</code> to{" "}
            <code className="data">seed~{suffixes}</code>, and if all of those
            fail the build fails rather than publish a figure that breaks the
            rules. The readout is computed from the finished route, never typed
            by hand: the seed actually used, the number of segments, and the
            length in lattice units (a diagonal step counts as √2).
          </p>
        </section>
      </div>
    </article>
  );
}
