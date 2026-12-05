import type { Metadata } from "next";
import Link from "next/link";

import { PlotFigure } from "../components/figure";
import { plotFromSeed } from "../lib/plot";
import { pages } from "../lib/site";

export const metadata: Metadata = {
  title: "Page not found | Callum Grey",
  description: "The requested page could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="baseline lattice">
      <div className="text-column flow">
        <h1>Page not found</h1>
        <p className="lede">This page doesn’t exist.</p>
        <PlotFigure
          plot={plotFromSeed("page-not-found", "end")}
          kind="end"
          title="Page not found"
          interrupted
        />
        <ul role="list" className="site-links recovery-links">
          {[pages.home, pages.projects, pages.tools, pages.writing].map(
            ({ href, title }) => (
              <li key={href}>
                <Link href={href} prefetch={false}>
                  {title}
                </Link>
              </li>
            ),
          )}
        </ul>
      </div>
    </div>
  );
}
