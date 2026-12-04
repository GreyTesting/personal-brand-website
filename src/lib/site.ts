import { experience, insights, projects } from "../content/catalog";
import { tools } from "../tools/manifest";

const fallbackOrigin = "https://example.com";
const configuredOrigin = process.env.SITE_URL;
const origin = parseOrigin(configuredOrigin ?? fallbackOrigin);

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

if (indexable && (!configuredOrigin || origin.origin === fallbackOrigin)) {
  throw new Error(
    "Set SITE_URL to the approved production origin before enabling indexing.",
  );
}

export const site = {
  name: "Callum Grey",
  origin,
  indexable,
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
  insights: {
    href: "/insights/",
    title: "Insights",
    description: "Articles on Callum Grey’s personal website.",
    placeholder: insights.some((entry) => entry.placeholder),
  },
  contact: {
    href: "/contact/",
    title: "Contact",
    description: "Contact information for Callum Grey.",
    placeholder: true,
  },
} as const;

export function entryPath(
  collection: "projects" | "insights" | "tools",
  slug: string,
) {
  return pages[collection].href + slug + "/";
}
