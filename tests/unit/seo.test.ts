import { afterEach, beforeEach, expect, it, vi } from "vitest";

const launchOrigin = "https://launch.example";

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("SITE_INDEXABLE", "true");
  vi.stubEnv("SITE_URL", launchOrigin);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.doUnmock("../../src/content/catalog");
  vi.doUnmock("../../src/lib/site");
  vi.doUnmock("../../src/tools/manifest");
});

it("advertises the production sitemap and lists only eligible routes", async () => {
  vi.doMock("../../src/content/catalog", () => ({
    experience: [{ placeholder: false }],
    projects: [
      { slug: "approved-work", placeholder: false },
      { slug: "draft-work", placeholder: true },
    ],
    writing: [{ slug: "approved-article", placeholder: false }],
  }));
  vi.doMock("../../src/tools/manifest", () => ({
    tools: [{ slug: "working-tool", placeholder: false }],
  }));

  const { default: sitemap } = await import("../../src/app/sitemap");
  const { default: robots } = await import("../../src/app/robots");
  expect(sitemap().map(({ url }) => url)).toEqual([
    launchOrigin + "/experience/",
    launchOrigin + "/tools/",
    launchOrigin + "/writing/",
    launchOrigin + "/security/",
    launchOrigin + "/projects/approved-work/",
    launchOrigin + "/writing/approved-article/",
    launchOrigin + "/tools/working-tool/",
  ]);
  expect(robots()).toEqual({
    rules: { userAgent: "*", allow: "/" },
    sitemap: launchOrigin + "/sitemap.xml",
  });
});

it("includes every top-level routed page in the sitemap once approved", async () => {
  vi.doMock("../../src/lib/site", async (importOriginal) => {
    const original =
      await importOriginal<typeof import("../../src/lib/site")>();
    return {
      ...original,
      pages: Object.fromEntries(
        Object.entries(original.pages).map(([key, page]) => [
          key,
          { ...page, placeholder: false },
        ]),
      ),
    };
  });
  const { default: sitemap } = await import("../../src/app/sitemap");
  const routes = [
    "/",
    ...Object.keys(import.meta.glob("../../src/app/*/page.tsx")).map((file) =>
      file.replace("../../src/app", "").replace("page.tsx", ""),
    ),
  ];
  const topLevelUrls = sitemap()
    .map(({ url }) => new URL(url).pathname)
    .filter((pathname) => pathname.split("/").filter(Boolean).length <= 1);
  expect(topLevelUrls.sort()).toEqual(routes.sort());
});

it("sets absolute canonical and Open Graph URLs and keeps flagged pages on noindex", async () => {
  const { pageMetadata } = await import("../../src/lib/metadata");
  const { pages } = await import("../../src/lib/site");
  const { metadata: notFoundMetadata } =
    await import("../../src/app/not-found");
  const href = "/projects/approved-work/";
  const entry = {
    href,
    title: "Approved work",
    description: "Project details",
  };
  const canonical = new URL(href, launchOrigin);

  expect(pageMetadata(entry)).toMatchObject({
    alternates: { canonical },
    openGraph: {
      url: canonical,
      images: [{ alt: "Callum Grey, with a plotted line drawing" }],
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
  });
  expect(pageMetadata({ ...entry, placeholder: true }).robots).toEqual({
    index: false,
    follow: false,
  });
  for (const page of [
    pages.home,
    pages.about,
    pages.contact,
    pages.colophon,
    pages.experience,
  ]) {
    expect(pageMetadata(page).robots).toEqual({ index: false, follow: false });
  }
  expect(notFoundMetadata.robots).toEqual({ index: false, follow: false });
});

it.each([
  undefined,
  "",
  "not a URL",
  "http://launch.example",
  "https://example.com",
  "https://launch.example/path",
  "https://launch.example:3000",
  "https://launch.example/?q=1",
  "https://launch.example/#section",
  "https://user@launch.example",
])("rejects the invalid launch origin %s", async (siteUrl) => {
  vi.stubEnv("SITE_URL", siteUrl);
  await expect(import("../../src/lib/site")).rejects.toThrow(/SITE_URL/);
});

it("defaults every absolute URL to the planned origin and stays noindex", async () => {
  vi.stubEnv("SITE_INDEXABLE", undefined);
  vi.stubEnv("SITE_URL", undefined);
  const { site, plannedOrigin } = await import("../../src/lib/site");
  const { pageMetadata } = await import("../../src/lib/metadata");
  expect(plannedOrigin).toBe("https://callumgrey.dev");
  expect(site.indexable).toBe(false);
  const metadata = pageMetadata({
    title: "About",
    description: "About.",
    href: "/about/",
  });
  expect(String(metadata.alternates?.canonical)).toBe(
    "https://callumgrey.dev/about/",
  );
  expect(String(metadata.openGraph?.url)).toBe("https://callumgrey.dev/about/");
  expect(String((metadata.openGraph?.images as { url: URL }[])[0].url)).toBe(
    "https://callumgrey.dev/opengraph-image.png",
  );
  expect(metadata.robots).toEqual({ index: false, follow: false });
});

it("needs an explicit SITE_URL to index, even for the planned origin", async () => {
  vi.stubEnv("SITE_URL", undefined);
  await expect(import("../../src/lib/site")).rejects.toThrow(/SITE_URL/);
  vi.resetModules();
  vi.stubEnv("SITE_URL", "https://callumgrey.dev");
  const { site } = await import("../../src/lib/site");
  expect(site.indexable).toBe(true);
});
