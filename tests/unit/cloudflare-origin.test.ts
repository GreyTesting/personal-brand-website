import { afterEach, beforeEach, expect, it, vi } from "vitest";

// Cloudflare Pages injects CF_PAGES=1 and CF_PAGES_URL at build time:
// https://developers.cloudflare.com/pages/configuration/build-configuration/#environment-variables
const deployment = "https://abc123.example-project.pages.dev";

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("SITE_INDEXABLE", undefined);
  vi.stubEnv("SITE_URL", undefined);
  vi.stubEnv("CF_PAGES", undefined);
  vi.stubEnv("CF_PAGES_URL", undefined);
});

afterEach(() => {
  vi.unstubAllEnvs();
});

async function canonical() {
  const { site } = await import("../../src/lib/site");
  const { pageMetadata } = await import("../../src/lib/metadata");
  const metadata = pageMetadata({
    title: "About",
    description: "About.",
    href: "/about/",
  });
  return {
    indexable: site.indexable,
    canonical: String(metadata.alternates?.canonical),
    ogUrl: String(metadata.openGraph?.url),
    ogImage: String((metadata.openGraph?.images as { url: URL }[])[0].url),
    robots: metadata.robots,
  };
}

it("keeps the planned origin outside Cloudflare Pages", async () => {
  vi.stubEnv("CF_PAGES_URL", deployment);
  expect(await canonical()).toMatchObject({
    indexable: false,
    canonical: "https://callumgrey.dev/about/",
  });
});

it("uses the deployment's origin on Cloudflare Pages without SITE_URL", async () => {
  vi.stubEnv("CF_PAGES", "1");
  vi.stubEnv("CF_PAGES_URL", deployment + "/");
  expect(await canonical()).toEqual({
    indexable: false,
    canonical: deployment + "/about/",
    ogUrl: deployment + "/about/",
    ogImage: deployment + "/opengraph-image.png",
    robots: { index: false, follow: false },
  });
});

it("lets an explicit SITE_URL win on Cloudflare Pages", async () => {
  vi.stubEnv("CF_PAGES", "1");
  vi.stubEnv("CF_PAGES_URL", deployment);
  vi.stubEnv("SITE_URL", "https://preview.example");
  expect(await canonical()).toMatchObject({
    indexable: false,
    canonical: "https://preview.example/about/",
  });
});

it.each([
  undefined,
  "",
  "not a url",
  "http://abc123.example-project.pages.dev",
])("fails the Cloudflare build for the deployment URL %j", async (value) => {
  vi.stubEnv("CF_PAGES", "1");
  vi.stubEnv("CF_PAGES_URL", value);
  await expect(import("../../src/lib/site")).rejects.toThrow(
    /CF_PAGES_URL|SITE_URL/,
  );
});

it("still needs an explicit SITE_URL to index on Cloudflare Pages", async () => {
  vi.stubEnv("CF_PAGES", "1");
  vi.stubEnv("CF_PAGES_URL", deployment);
  vi.stubEnv("SITE_INDEXABLE", "true");
  await expect(import("../../src/lib/site")).rejects.toThrow(/SITE_URL/);
});
