import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { insights, projects } from "../../src/content/catalog";
import { entryPath, pages } from "../../src/lib/site";
import { tools } from "../../src/tools/manifest";

const toolHref = entryPath("tools", "text-encode");

const routes = [
  ...Object.values(pages).map(({ href, title }) => ({
    href,
    title: href === "/" ? "Callum Grey" : title,
    status: 200,
  })),
  ...(
    [
      ["projects", projects],
      ["tools", tools],
      ["insights", insights],
    ] as const
  ).flatMap(([collection, entries]) =>
    entries.map((entry) => ({
      href: entryPath(collection, entry.slug),
      title: entry.title,
      status: 200,
    })),
  ),
  { href: "/projects/missing-entry/", title: "Page not found", status: 404 },
];

for (const { href, title, status } of routes) {
  test("renders and passes axe at " + href, async ({ page, baseURL }) => {
    const runtimeErrors: string[] = [];
    const crossOriginRequests: string[] = [];

    page.on("pageerror", (error) => runtimeErrors.push(error.message));
    page.on("console", (message) => {
      if (
        message.type() === "error" &&
        !message.text().startsWith("Failed to load resource:")
      ) {
        runtimeErrors.push(message.text());
      }
    });
    page.on("request", (request) => {
      if (new URL(request.url()).origin !== baseURL)
        crossOriginRequests.push(request.url());
    });

    const response = await page.goto(href);
    expect(response?.status()).toBe(status);
    expect(response?.headers()["content-security-policy"]).toContain(
      "script-src 'self'",
    );
    expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
    await expect(
      page.getByRole("heading", { level: 1, name: title, exact: true }),
    ).toBeVisible();

    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const pageLink of Object.values(pages)) {
      await expect(
        nav.getByRole("link", { name: pageLink.title, exact: true }),
      ).toHaveAttribute("href", pageLink.href);
    }

    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await page.keyboard.press("Tab");
    await expect(skipLink).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(page.viewportSize()!.width);

    if (status === 200) {
      const entries = href.split("/").filter(Boolean);
      if (entries.length === 2)
        await expect(
          page.getByText("Placeholder", { exact: true }),
        ).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new URL(href, "https://example.com").href,
      );
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
        "content",
        await page.title(),
      );
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        "content",
        "summary",
      );
    }
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
      "content",
      /noindex/,
    );

    if (href === toolHref) {
      await expect(
        page.getByRole("textbox", { name: "Text to encode" }),
      ).toBeVisible();
    }

    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(axe.violations).toEqual([]);
    expect(crossOriginRequests).toEqual([]);
    expect(runtimeErrors).toEqual([]);

    if (href === toolHref) {
      const width = page.viewportSize()!.width;
      await page.screenshot({
        path: test.info().outputPath("tool-" + width + ".png"),
        fullPage: true,
      });
      if (width === 390) {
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
  });
}

test("navigates to the lazy tool and encodes text with validation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Tools" })
    .click();
  await page.getByRole("link", { name: "Text to Base64" }).click();
  await expect(page).toHaveURL(/\/tools\/text-encode\/$/);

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
