import { experience, writing, projects } from "../content/catalog";
import { tools } from "../tools/manifest";
import { syntheticContent } from "./synthetic";

/**
 * The site's origin, in one place. Canonical, og:url, og:image, the Twitter
 * image, robots and the sitemap all resolve against `site.origin`.
 *
 * The default is the planned production origin (D-021). It is configuration
 * only: nothing is purchased or deployed, and every page stays `noindex`
 * until a launch build sets SITE_INDEXABLE=true with an explicit SITE_URL.
 * Set SITE_URL to describe a specific preview host.
 */
export const plannedOrigin = "https://callumgrey.dev";
const reservedOrigin = "https://example.com";
const configuredOrigin = process.env.SITE_URL;
const origin = parseOrigin(configuredOrigin ?? plannedOrigin);

function parseOrigin(value: string) {
  try {
    return new URL(value);
  } catch {
    throw new Error("SITE_URL must be a valid HTTPS origin.");
  }
}

if (
  origin.protocol !== "https:" ||
  origin.username ||
  origin.password ||
  origin.port ||
  origin.pathname !== "/" ||
  origin.search ||
  origin.hash
) {
  throw new Error(
    "SITE_URL must be an HTTPS origin with no path, port, credentials, query or fragment.",
  );
}

const indexable = process.env.SITE_INDEXABLE === "true";

if (indexable && (!configuredOrigin || origin.origin === reservedOrigin)) {
  throw new Error(
    "Set SITE_URL to the approved production origin before enabling indexing.",
  );
}

// The synthetic design-review fixture must never be published for indexing.
if (indexable && syntheticContent) {
  throw new Error(
    "SITE_SYNTHETIC=true cannot be combined with SITE_INDEXABLE=true: synthetic content is never indexable.",
  );
}

export const site = {
  name: "Callum Grey",
  origin,
  indexable,
  synthetic: syntheticContent,
};

export const pages = {
  home: {
    href: "/",
    title: "Home",
    description: "The personal website of Callum Grey.",
    placeholder: true,
  },
  about: {
    href: "/about/",
    title: "About",
    description: "About Callum Grey.",
    placeholder: true,
  },
  experience: {
    href: "/experience/",
    title: "Experience",
    description: "Experience on Callum Grey’s personal website.",
    placeholder: experience.some((entry) => entry.placeholder),
  },
  projects: {
    href: "/projects/",
    title: "Projects",
    description: "Projects on Callum Grey’s personal website.",
    placeholder: projects.some((entry) => entry.placeholder),
  },
  tools: {
    href: "/tools/",
    title: "Tools",
    description: "Browser-based tools on Callum Grey’s personal website.",
    placeholder: tools.some((entry) => entry.placeholder),
  },
  writing: {
    href: "/writing/",
    title: "Writing",
    description: "Articles on Callum Grey’s personal website.",
    placeholder: writing.some((entry) => entry.placeholder),
  },
  contact: {
    href: "/contact/",
    title: "Contact",
    description: "Contact information for Callum Grey.",
    placeholder: true,
  },
  security: {
    href: "/security/",
    title: "Security",
    description: "How to report a security issue with this site.",
    placeholder: false,
  },
  colophon: {
    href: "/colophon/",
    title: "Colophon",
    description:
      "Typefaces and the figure generator used on Callum Grey’s website.",
    placeholder: true,
  },
} as const;

export function entryPath(
  collection: "projects" | "writing" | "tools",
  slug: string,
) {
  return pages[collection].href + slug + "/";
}
