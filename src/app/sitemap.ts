import type { MetadataRoute } from "next";

import { projects, insights } from "../content/catalog";
import { entryPath, pages, site } from "../lib/site";
import { tools } from "../tools/manifest";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexable) return [];

  const collections = { projects, insights, tools } as const;
  const entryPaths = (["projects", "insights", "tools"] as const).flatMap(
    (collection) =>
      collections[collection]
        .filter((entry) => !entry.placeholder)
        .map((entry) => entryPath(collection, entry.slug)),
  );

  return [
    ...Object.values(pages)
      .filter((page) => !page.placeholder)
      .map((page) => page.href),
    ...entryPaths,
  ].map((href) => ({
    url: new URL(href, site.origin).href,
  }));
}
