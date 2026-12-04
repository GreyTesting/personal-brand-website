import type { ReactNode } from "react";
import Link from "next/link";

import { pages, site } from "../lib/site";
import "../styles/global.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <header className="border-b border-line">
          <nav aria-label="Primary" className="page-width py-4">
            <ul role="list" className="flex flex-wrap gap-x-4 gap-y-2">
              {Object.values(pages).map((page) => (
                <li key={page.href}>
                  <Link href={page.href}>{page.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <main
          className="page-width space-y-4 py-6"
          id="main-content"
          tabIndex={-1}
        >
          {children}
        </main>
        <footer className="border-t border-line">
          <p className="page-width py-4">{site.name}</p>
        </footer>
      </body>
    </html>
  );
}
