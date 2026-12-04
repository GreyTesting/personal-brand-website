import type { ReactNode } from "react";
import { NavLink } from "../components/nav-link";

import { pages, site } from "../lib/site";
import "../styles/global.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-site-indexable={site.indexable ? "true" : undefined}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <header className="site-header">
          <nav aria-label="Primary" className="page-width site-nav">
            <ul role="list" className="site-nav-list">
              {Object.values(pages).map((page) => (
                <li key={page.href}>
                  <NavLink href={page.href}>{page.title}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <main className="page-width site-main" id="main-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <p className="page-width site-footer-content">{site.name}</p>
        </footer>
      </body>
    </html>
  );
}
