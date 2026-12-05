import { afterEach, beforeEach, expect, it, vi } from "vitest";

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("SITE_INDEXABLE", undefined);
  vi.stubEnv("SITE_SYNTHETIC", undefined);
  vi.stubEnv("SITE_URL", undefined);
});

afterEach(() => {
  vi.unstubAllEnvs();
});

async function load() {
  const catalog = await import("../../src/content/catalog");
  const about = await import("../../src/content/about");
  const { site } = await import("../../src/lib/site");
  const { pageMetadata } = await import("../../src/lib/metadata");
  return { catalog, about, site, pageMetadata };
}

function texts(catalog: Awaited<ReturnType<typeof load>>["catalog"]) {
  return JSON.stringify([
    catalog.profile,
    catalog.contact,
    catalog.experience,
    catalog.projects,
    catalog.writing,
    catalog.article,
  ]);
}

it("keeps the default build free of synthetic content", async () => {
  const { catalog, about, site } = await load();
  const synthetic = await import("../../src/content/synthetic");
  expect(site.synthetic).toBe(false);
  expect(catalog.projects[0].title).toBe("[PLACEHOLDER: Ledger of Changes]");
  expect(texts(catalog)).not.toContain("(fictional)");
  expect(texts(catalog)).not.toContain(synthetic.syntheticArticle.opening);
  expect(about.aboutApproach[0]).toContain("[PLACEHOLDER:");
});

it("serves long fictional content, still flagged, only with SITE_SYNTHETIC=true", async () => {
  vi.stubEnv("SITE_SYNTHETIC", "true");
  const { catalog, about, site, pageMetadata } = await load();
  expect(site.synthetic).toBe(true);
  expect(site.indexable).toBe(false);
  for (const collection of [
    catalog.experience,
    catalog.projects,
    catalog.writing,
  ]) {
    expect(collection.length).toBeGreaterThan(2);
    // Flagged so the sitemap omits them and every page keeps noindex.
    expect(collection.every((entry) => entry.placeholder)).toBe(true);
  }
  expect(
    catalog.experience.every((entry) =>
      entry.organisation.endsWith("(fictional)"),
    ),
  ).toBe(true);
  expect(catalog.projects.map(({ slug }) => slug)).toEqual([
    "ledger-of-changes",
    "quiet-hours",
    "paper-trail",
  ]);
  expect(catalog.projects[0].title.length).toBeGreaterThan(40);
  expect(catalog.writing[0].summary.length).toBeGreaterThan(150);
  expect(catalog.article.afterCode.length).toBeGreaterThan(1);
  expect(about.aboutApproach.join(" ")).not.toContain("[PLACEHOLDER:");
  // Contact details are never invented, even in synthetic mode.
  expect(catalog.profile.email).toBe("[PLACEHOLDER: email address]");

  const metadata = pageMetadata({
    title: "Projects",
    description: "Synthetic",
    href: "/projects/",
  });
  expect(metadata.title).toBe("[SYNTHETIC] Projects | Callum Grey");
  expect(metadata.robots).toEqual({ index: false, follow: false });
});

it("refuses to build an indexable synthetic site", async () => {
  vi.stubEnv("SITE_SYNTHETIC", "true");
  vi.stubEnv("SITE_INDEXABLE", "true");
  vi.stubEnv("SITE_URL", "https://launch.example");
  await expect(import("../../src/lib/site")).rejects.toThrow(
    "synthetic content is never indexable",
  );
});
