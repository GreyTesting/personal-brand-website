import { profile } from "../content/catalog";
import { pages, site } from "../lib/site";
import { FooterMark, HeaderMark } from "./marks";
import { NavLink } from "./nav-link";
import { Copy } from "./presentation";

const sections = [
  pages.about,
  pages.experience,
  pages.projects,
  pages.tools,
  pages.writing,
  pages.contact,
];

function SiteLinks() {
  return (
    <ul role="list" className="site-links">
      {sections.map(({ href, title }) => (
        <li key={href}>
          <NavLink href={href}>{title}</NavLink>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <NavLink className="header-mark" href="/" label={site.name + ", home"}>
          <HeaderMark />
        </NavLink>
        <nav aria-label="Primary" className="primary-nav">
          <SiteLinks />
        </nav>
        <button
          type="button"
          className="menu-open"
          data-menu-open
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
        >
          Menu
        </button>
      </div>
      <dialog className="mobile-menu" id="mobile-menu" aria-label="Menu">
        <div className="page-width">
          <div className="menu-top">
            <button type="button" data-menu-close>
              Close
            </button>
          </div>
          <nav aria-label="Primary">
            <SiteLinks />
          </nav>
        </div>
      </dialog>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-navigation">
          <nav aria-label="Footer">
            <SiteLinks />
          </nav>
          <ul role="list" className="site-links">
            <li>
              <NavLink href="/security/">Security</NavLink>
            </li>
            <li>
              <NavLink href="/colophon/">Colophon</NavLink>
            </li>
            {profile.profiles.map((label) => (
              <li key={label}>
                <Copy>{label}</Copy>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-signoff small">
          <p>
            <FooterMark />{" "}
            <span>
              © {site.name}, <Copy>{profile.year}</Copy>
            </span>
          </p>
          <fieldset className="theme-control">
            <legend className="sr-only">Theme</legend>
            {["Dark", "Light", "System"].map((label) => (
              <label key={label}>
                <input
                  type="radio"
                  name="theme"
                  value={label.toLowerCase()}
                  defaultChecked={label === "System"}
                />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>
        </div>
      </div>
    </footer>
  );
}
