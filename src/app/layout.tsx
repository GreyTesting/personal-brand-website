import type { Metadata } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";

import { SiteFooter, SiteHeader } from "../components/site-shell";
import { plottedPalette } from "../lib/plotted-palette";
import { site } from "../lib/site";
import { syntheticNotice } from "../lib/synthetic";
import "../styles/global.css";

export const metadata: Metadata = {
  metadataBase: site.origin,
  icons: {
    icon: [
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: {
      url: "/apple-touch-icon.png",
      sizes: "180x180",
      type: "image/png",
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  preload("/fonts/hanken-grotesk-latin.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });
  return (
    <html
      lang="en"
      data-site-indexable={site.indexable ? "true" : undefined}
      {...(site.synthetic && { "data-site-synthetic": "true" })}
      suppressHydrationWarning
    >
      <head>
        <meta
          name="theme-color"
          content={plottedPalette.dark.background}
          data-theme-color="dark"
          media="not (prefers-color-scheme: light)"
          suppressHydrationWarning
        />
        <meta
          name="theme-color"
          content={plottedPalette.light.background}
          data-theme-color="light"
          media="(prefers-color-scheme: light)"
          suppressHydrationWarning
        />
        {/* Apply a saved theme before paint under the same-origin CSP. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/plotted-theme.js" />
        <script src="/plotted-ui.js" defer />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {site.synthetic && (
          <aside
            className="synthetic-notice"
            aria-label="Synthetic content notice"
          >
            <p>
              <strong>Synthetic</strong> {syntheticNotice}
            </p>
          </aside>
        )}
        <SiteHeader />
        <main className="page-width site-main" id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
