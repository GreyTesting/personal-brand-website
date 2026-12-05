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

function SecondaryLinks() {
  return (
    <>
      <li>
        <NavLink href="/security/">Security</NavLink>
      </li>
      <li>
        <NavLink href="/colophon/">Colophon</NavLink>
      </li>
    </>
  );
}

// Two instances exist (footer and mobile menu), so each needs its own radio
// group name; plotted-ui.js keeps them in step.
function ThemeControl({ name }: { name: string }) {
  return (
    <fieldset className="theme-control" data-theme-control>
      <legend className="sr-only">Theme</legend>
      {["Dark", "Light", "System"].map((label) => (
        <label key={label}>
          <input
            type="radio"
            name={name}
            value={label.toLowerCase()}
            defaultChecked={label === "System"}
          />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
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
          <div className="menu-secondary">
            <ul role="list" className="site-links">
              <SecondaryLinks />
            </ul>
            <ThemeControl name="theme-menu" />
          </div>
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
            <SecondaryLinks />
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
          <ThemeControl name="theme" />
        </div>
      </div>
    </footer>
  );
}
