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
    launchOrigin + "/projects/approved-work/",
    launchOrigin + "/writing/approved-article/",
    launchOrigin + "/tools/working-tool/",
  ]);
  expect(robots()).toEqual({
    rules: { userAgent: "*", allow: "/" },
    sitemap: launchOrigin + "/sitemap.xml",
  });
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
    openGraph: { url: canonical },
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
