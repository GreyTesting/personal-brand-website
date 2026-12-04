const fallbackOrigin = "https://example.com";
const origin = new URL(process.env.SITE_URL ?? fallbackOrigin);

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

if (indexable && origin.origin === fallbackOrigin) {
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
  },
  about: { href: "/about/", title: "About", description: "About Callum Grey." },
  experience: {
    href: "/experience/",
    title: "Experience",
    description: "Experience on Callum Grey’s personal website.",
  },
  projects: {
    href: "/projects/",
    title: "Projects",
    description: "Projects on Callum Grey’s personal website.",
  },
  tools: {
    href: "/tools/",
    title: "Tools",
    description: "Browser-based tools on Callum Grey’s personal website.",
  },
  insights: {
    href: "/insights/",
    title: "Insights",
    description: "Articles on Callum Grey’s personal website.",
  },
  contact: {
    href: "/contact/",
    title: "Contact",
    description: "Contact information for Callum Grey.",
  },
} as const;

export function entryPath(
  collection: "projects" | "insights" | "tools",
  slug: string,
) {
  return pages[collection].href + slug + "/";
}
