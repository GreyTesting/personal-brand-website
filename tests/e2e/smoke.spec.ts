import { gzipSync } from "node:zlib";

import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { parse, type DefaultTreeAdapterTypes } from "parse5";

import { writing, projects } from "../../src/content/catalog";
import { entryPath, pages, plannedOrigin } from "../../src/lib/site";
import { tools } from "../../src/tools/manifest";

const toolHref = entryPath("tools", "text-encode");
const tokenHref = entryPath("tools", "token-inspector");
const csp =
  "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; object-src 'none'";
const immutable = "public, max-age=31536000, immutable";

type Node = DefaultTreeAdapterTypes.Node;

/** Reads metadata from the served HTML's head, as a crawler sees it. */
function rawHead(html: string) {
  const document = parse(html);
  const htmlElement = document.childNodes.find(
    (node): node is DefaultTreeAdapterTypes.Element => node.nodeName === "html",
  )!;
  const headElement = htmlElement.childNodes.find(
    (node): node is DefaultTreeAdapterTypes.Element => node.nodeName === "head",
  )!;
  const elements = headElement.childNodes.filter(
    (node: Node): node is DefaultTreeAdapterTypes.Element => "attrs" in node,
  );
  const attr = (element: DefaultTreeAdapterTypes.Element, name: string) =>
    element.attrs.find((entry) => entry.name === name)?.value;
  const title = elements.find((element) => element.nodeName === "title");
  return {
    title: title?.childNodes
      .map((node) => ("value" in node ? node.value : ""))
      .join(""),
    canonical: elements
      .filter(
        (element) =>
          element.nodeName === "link" && attr(element, "rel") === "canonical",
      )
      .map((element) => attr(element, "href"))[0],
    meta: (key: "name" | "property", value: string) =>
      elements
        .filter(
          (element) =>
            element.nodeName === "meta" && attr(element, key) === value,
        )
        .map((element) => attr(element, "content"))[0],
  };
}

const primaryPages = [
  pages.about,
  pages.experience,
  pages.projects,
  pages.tools,
  pages.writing,
  pages.contact,
];

const routes = [
  ...Object.values(pages).map(({ href, title }) => ({
    href,
    title: href === "/" ? "Callum Grey" : title,
    status: 200,
    placeholderEntry: href === pages.colophon.href,
  })),
  ...(
    [
      ["projects", projects],
      ["tools", tools.filter((tool) => tool.status === "available")],
      ["writing", writing],
    ] as const
  ).flatMap(([collection, entries]) =>
    entries.map((entry) => ({
      href: entryPath(collection, entry.slug),
      title: entry.title,
      status: 200,
      placeholderEntry: entry.placeholder,
    })),
  ),
  {
    href: "/projects/missing-entry/",
    title: "Page not found",
    status: 404,
    placeholderEntry: false,
  },
];

for (const colorScheme of ["dark", "light"] as const) {
  for (const { href, title, status, placeholderEntry } of routes) {
    test(
      "renders and passes axe at " + href + " in " + colorScheme,
      async ({ page, baseURL, request }) => {
        await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
        const runtimeErrors: string[] = [];
        const crossOriginRequests: string[] = [];

        const badResponses: string[] = [];
        const failedRequests: string[] = [];
        const scripts = new Map<string, Promise<number>>();
        const documentUrl = new URL(href, baseURL).href;

        page.on("pageerror", (error) => runtimeErrors.push(error.message));
        page.on("console", (message) => {
          const expected404 =
            status === 404 &&
            message.location().url === documentUrl &&
            message.text().startsWith("Failed to load resource:");
          if (message.type() === "error" && !expected404)
            runtimeErrors.push(message.text());
        });
        page.on("request", (request) => {
          if (new URL(request.url()).origin !== baseURL)
            crossOriginRequests.push(request.url());
        });
        page.on("requestfailed", (request) => {
          failedRequests.push(
            request.method() +
              " " +
              request.url() +
              " " +
              request.failure()?.errorText,
          );
        });
        page.on("response", (response) => {
          const url = new URL(response.url());
          if (url.origin !== baseURL) return;
          const request = response.request();
          const expected404 =
            status === 404 &&
            request.isNavigationRequest() &&
            request.frame() === page.mainFrame() &&
            url.href === documentUrl;
          if (response.status() >= 400 && !expected404) {
            badResponses.push(response.status() + " " + url.pathname);
          }
          if (
            response.ok() &&
            request.resourceType() === "script" &&
            !scripts.has(url.pathname)
          ) {
            scripts.set(
              url.pathname,
              response.body().then(
                (body) => gzipSync(body).byteLength,
                () => -1,
              ),
            );
          }
          if (
            response.ok() &&
            /^\/(?:_next\/static|_site\/scripts)\//.test(url.pathname) &&
            response.headers()["cache-control"] !== immutable
          ) {
            badResponses.push(
              "Missing immutable Cache-Control for " + url.pathname,
            );
          }
        });

        const response = await page.goto(href);
        expect(response?.status()).toBe(status);
        expect(response?.headers()).toMatchObject({
          "content-security-policy": csp,
          "cross-origin-opener-policy": "same-origin",
          "cross-origin-resource-policy": "same-origin",
          "permissions-policy":
            "camera=(), geolocation=(), microphone=(), payment=(), usb=()",
          "referrer-policy": "no-referrer",
          "strict-transport-security": "max-age=31536000",
          "x-content-type-options": "nosniff",
          "x-frame-options": "DENY",
          // The preview export is not indexable: belt and braces for the
          // robots meta tag (scripts/harden-export.mjs).
          "x-robots-tag": "noindex",
        });
        expect(response?.headers()["cache-control"]).toBeUndefined();
        const scriptsInHtml = await page
          .locator("script:not([src])")
          .evaluateAll(
            (elements) =>
              elements.filter(
                (element) =>
                  !["application/json", "application/ld+json"].includes(
                    element.getAttribute("type") ?? "",
                  ),
              ).length,
          );
        expect(scriptsInHtml).toBe(0);
        const bootstrap = page.locator('script[src^="/_site/scripts/"]');
        expect(await bootstrap.count()).toBeGreaterThan(0);
        expect(
          await bootstrap.evaluateAll((elements) =>
            elements.every(
              (element) =>
                !element.hasAttribute("async") &&
                (element.hasAttribute("defer") ||
                  element.getAttribute("type") === "module"),
            ),
          ),
        ).toBe(true);
        await expect(
          page.getByRole("heading", { level: 1, name: title, exact: true }),
        ).toBeVisible();

        const skipLink = page.getByRole("link", { name: "Skip to content" });
        await page.keyboard.press("Tab");
        await expect(skipLink).toBeFocused();
        await page.keyboard.press("Enter");
        await expect(page.getByRole("main")).toBeFocused();
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(page.viewportSize()!.width);

        const home = page.getByRole("link", { name: "Callum Grey, home" });
        await expect(home).toHaveAttribute("href", "/");
        if (href === "/")
          await expect(home).toHaveAttribute("aria-current", "page");

        const menu = page.getByRole("button", { name: "Menu", exact: true });
        const mobile = page.viewportSize()!.width < 768;
        if (mobile) await menu.click();
        const nav = page.getByRole("navigation", { name: "Primary" });
        for (const pageLink of primaryPages) {
          await expect(
            nav.getByRole("link", { name: pageLink.title, exact: true }),
          ).toHaveAttribute("href", pageLink.href);
        }
        const section = "/" + href.split("/").filter(Boolean)[0] + "/";
        if (
          status === 200 &&
          primaryPages.some((entry) => entry.href === section)
        ) {
          const current = nav.locator("a[aria-current]");
          await expect(current).toHaveAttribute("href", section);
          await expect(current).toHaveAttribute(
            "aria-current",
            href === section ? "page" : "location",
          );
        }
        if (mobile) await page.keyboard.press("Escape");

        // SEO reads the HTML as served, before any script runs, because
        // crawlers and link previews may not execute JavaScript.
        const head = rawHead(await (await request.get(href)).text());
        expect(head.title).toMatch(/\S/);
        expect(head.meta("name", "description")).toMatch(/\S/);
        if (status === 200) {
          if (placeholderEntry)
            await expect(
              page.locator("main [data-placeholder]").first(),
            ).toBeVisible();
          const canonical = new URL(href, plannedOrigin).href;
          expect(head.canonical).toBe(canonical);
          expect(head.meta("property", "og:url")).toBe(canonical);
          expect(head.meta("property", "og:title")).toBe(head.title);
          expect(head.meta("property", "og:description")).toBe(
            head.meta("name", "description"),
          );
          // Item 13: project pages carry their own figure's card.
          expect(head.meta("property", "og:image")).toBe(
            /^\/projects\/[^/]+\/$/.test(href)
              ? new URL(href + "og.png", plannedOrigin).href
              : plannedOrigin + "/opengraph-image.png",
          );
          expect(head.meta("name", "twitter:card")).toBe("summary_large_image");
        }
        expect(head.meta("name", "robots")).toMatch(/noindex/);

        if (href === toolHref) {
          await expect(
            page.getByRole("textbox", { name: "Text to encode" }),
          ).toBeVisible();
        }

        if (href === tokenHref) {
          await expect(
            page.getByRole("textbox", { name: "Token", exact: true }),
          ).toBeVisible();
        }

        const axe = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(axe.violations).toEqual([]);
        await page.waitForLoadState("networkidle");
        expect(crossOriginRequests).toEqual([]);
        expect(badResponses).toEqual([]);
        expect(failedRequests).toEqual([]);
        expect(runtimeErrors).toEqual([]);
        const scriptSizes = await Promise.all(scripts.values());
        expect(scriptSizes.length).toBeGreaterThan(0);
        expect(scriptSizes).not.toContain(-1);
        const scriptBytes = scriptSizes.reduce(
          (total, bytes) => total + bytes,
          0,
        );
        console.log(
          href + " uses " + scriptBytes + " gzip bytes of JavaScript",
        );
        expect(scriptBytes).toBeLessThanOrEqual(160 * 1024);

        if (href === toolHref || href === tokenHref) {
          const width = page.viewportSize()!.width;
          await page.screenshot({
            path: test
              .info()
              .outputPath("tool-" + width + "-" + colorScheme + ".png"),
            fullPage: true,
          });
          if (href === toolHref && width === 390) {
            for (const baseline of [360, 768]) {
              await page.setViewportSize({ width: baseline, height: 900 });
              expect(
                await page.evaluate(() => document.documentElement.scrollWidth),
              ).toBeLessThanOrEqual(baseline);
              await page.screenshot({
                path: test.info().outputPath("tool-" + baseline + ".png"),
                fullPage: true,
              });
            }
          }
        }
      },
    );
  }
}

test("reaches every page from its navigation links and recovers from a 404", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(pages.home.href);
  const mobile = page.viewportSize()!.width < 768;

  async function openSection(section: (typeof primaryPages)[number]) {
    if (mobile)
      await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: section.title, exact: true })
      .click();
    await expect(page).toHaveURL(section.href);
  }

  for (const section of primaryPages) {
    await openSection(section);
    const details = routes.filter(
      ({ href, status }) =>
        status === 200 &&
        href !== section.href &&
        href.startsWith(section.href),
    );
    for (const detail of details) {
      await page
        .getByRole("main")
        .locator('a[href="' + detail.href + '"]')
        .click();
      await expect(page).toHaveURL(detail.href);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: detail.title,
          exact: true,
        }),
      ).toBeVisible();
      await openSection(section);
    }
  }

  for (const supporting of [pages.security, pages.colophon]) {
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: supporting.title, exact: true })
      .click();
    await expect(page).toHaveURL(supporting.href);
  }
  await page.getByRole("link", { name: "Callum Grey, home" }).click();
  await expect(page).toHaveURL(pages.home.href);

  await page.goto("/projects/missing-entry/");
  await page
    .getByRole("main")
    .getByRole("link", { name: pages.writing.title, exact: true })
    .click();
  await expect(page).toHaveURL(pages.writing.href);
});

test("navigates to the lazy tool and encodes text with validation", async ({
  page,
}) => {
  await page.goto("/");
  const initialDocument = await page.evaluate(() => performance.timeOrigin);
  if (page.viewportSize()!.width < 768) {
    await page.getByRole("button", { name: "Menu", exact: true }).click();
  }
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Tools" })
    .click();
  await page.getByRole("link", { name: "Text to Base64" }).click();
  await expect(page).toHaveURL(/\/tools\/text-encode\/$/);

  expect(await page.evaluate(() => performance.timeOrigin)).toBe(
    initialDocument,
  );

  const input = page.getByRole("textbox", { name: "Text to encode" });
  const output = page.getByRole("textbox", { name: "Base64 result" });
  const encode = page.getByRole("button", { name: "Encode" });
  const feedback = page.locator("form").getByRole("alert");
  await encode.click();
  await expect(feedback).toHaveText("Enter between 1 and 4096 characters.");
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await input.fill("café 🚀");
  await encode.click();
  await expect(output).toHaveValue("Y2Fmw6kg8J+agA==");
  await expect(feedback).toHaveCount(0);
  await input.fill("a".repeat(4097));
  await encode.click();
  await expect(output).toHaveValue("");
  await expect(feedback).toBeVisible();
});

test("serves robots and sitemap for a pre-launch build", async ({
  request,
}) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toMatch(/User-Agent: \*\s+Allow: \//i);
  expect(await robots.text()).not.toContain("Sitemap:");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain("<urlset");
  expect(await sitemap.text()).not.toContain("<loc>");
});
