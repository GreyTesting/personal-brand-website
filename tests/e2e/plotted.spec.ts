import { expect, test, type Page } from "@playwright/test";

const detail = "/projects/ledger-of-changes/";
const article = "/writing/threat-models-for-small-teams/";

async function box(page: Page, selector: string) {
  const bounds = await page.locator(selector).first().boundingBox();
  if (!bounds) throw new Error("No rendered box for " + selector);
  return bounds;
}

test("keeps the canonical figure and positions it according to the viewport", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  const drawing = page.locator(".opening .plot-route");
  const path = await drawing.getAttribute("d");
  expect(path).toBeTruthy();

  for (const width of [360, 390, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(drawing).toHaveAttribute("d", path!);
    const plotted = await box(page, ".opening .plot-drawing");
    const title = await box(page, "h1");
    if (width < 1024) expect(title.y).toBeLessThan(plotted.y);
    if (width < 768) expect(plotted.width).toBeCloseTo(width, 0);

    const rowFigure = await box(page, ".entry-row .plot-drawing");
    const readout = await box(page, ".entry-row .plot-readout");
    expect(Math.abs(rowFigure.x - readout.x)).toBeLessThanOrEqual(1);
    if (width < 768) {
      expect(rowFigure.y).toBeLessThan((await box(page, ".entry-row h3")).y);
      expect(rowFigure.width).toBeCloseTo(readout.width, 0);
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }

  await page.goto("/about/");
  await expect(page.locator(".plot--hero .plot-route")).toHaveAttribute(
    "d",
    path!,
  );
  for (const name of [
    "Approach",
    "Security thinking",
    "How the figures are made",
  ]) {
    await expect(
      page.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
  }
  await expect(
    page.locator("[data-security-method] [data-placeholder]"),
  ).toHaveCount(0);
  await expect(page.locator("[data-security-method] a")).toHaveAttribute(
    "href",
    "/security/",
  );
  expect(
    (await box(page, "[data-security-method] a")).height,
  ).toBeGreaterThanOrEqual(44);

  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(detail);
    const plotted = await box(page, ".plot--detail .plot-drawing");
    expect(plotted.width).toBeCloseTo(width, 0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});

test("aligns project facts and the experience sequence to title baselines", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(detail);
  await page.evaluate(() => document.fonts.ready);
  const distance = await page.evaluate(() => {
    const measures = [".project-title h1", ".fact-sheet dt"].map((selector) => {
      const label = document.querySelector(selector)!;
      const baseline = document.createElement("span");
      baseline.style.cssText =
        "display:inline-block;width:0;height:0;vertical-align:baseline";
      label.prepend(baseline);
      return baseline.getBoundingClientRect().top;
    });
    return Math.abs(measures[0] - measures[1]);
  });
  expect(distance).toBeLessThanOrEqual(2);
  const measure = await page
    .locator(".project-prose .reading")
    .evaluate((node) => {
      const limit = document.createElement("div");
      limit.style.inlineSize = "72ch";
      limit.style.position = "absolute";
      node.append(limit);
      const result = {
        width: node.getBoundingClientRect().width,
        limit: limit.getBoundingClientRect().width,
      };
      limit.remove();
      return result;
    });
  expect(measure.width).toBeLessThanOrEqual(measure.limit);

  await page.setViewportSize({ width: 360, height: 900 });
  const mobileOrder = await Promise.all(
    [
      ".plot--detail",
      ".breadcrumb",
      "h1",
      ".project-title .lede",
      ".fact-sheet",
      ".project-prose",
    ].map(async (selector) => (await box(page, selector)).y),
  );
  expect(mobileOrder).toEqual([...mobileOrder].sort((a, b) => a - b));
  await expect(
    page.getByRole("heading", { name: "Approach" }).locator("..").locator("p"),
  ).toHaveCount(3);
  await page.goto("/projects/paper-trail/");
  await expect(
    page.locator(".fact-sheet dt").getByText("Stack", { exact: true }),
  ).toHaveCount(0);
  expect(await page.locator(".fact-sheet dd").allTextContents()).not.toContain(
    "",
  );

  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/experience/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".sequence-drawing path")).toHaveAttribute(
      "d",
      /^M/,
    );
    const markers = await page
      .locator(".sequence-baseline")
      .evaluateAll((positions) =>
        positions.map((position) => {
          const dot = position
            .querySelector(".sequence-dot")!
            .getBoundingClientRect();
          const baseline = position.getBoundingClientRect().top;
          return { baseline, centre: dot.top + dot.height / 2 };
        }),
      );
    expect(markers).toHaveLength(3);
    for (const { baseline, centre } of markers)
      expect(Math.abs(baseline - centre)).toBeLessThanOrEqual(2);
    expect(
      Math.abs(
        markers[1].centre -
          markers[0].centre -
          (markers[2].centre - markers[1].centre),
      ),
    ).toBeLessThanOrEqual(2);
  }
});

test("puts figures, dates and disclosure controls in the intended places", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("/tools/");
  await expect(page.locator("main .plot--row")).toHaveCount(3);
  await expect(
    page.getByRole("link", { name: "[PLACEHOLDER: Text hasher]" }),
  ).toHaveCount(0);
  for (const slug of ["token-inspector", "text-encode"]) {
    await page.goto("/tools/" + slug + "/");
    await expect(page.locator("main svg")).toHaveCount(0);
  }
  await page.goto("/writing/");
  await expect(page.locator("main svg")).toHaveCount(0);
  await expect(page.locator("[data-entry-date]").first()).toHaveCSS(
    "font-family",
    /Hanken Grotesk/,
  );
  await page.goto(article);
  const aside = page.getByRole("complementary", { name: "Sidenote" });
  const toggle = page.getByRole("button", { name: "Sidenote" });
  await expect(aside).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(aside).toBeVisible();
  expect((await box(page, ".plot--end")).y).toBeLessThan(
    (await box(page, ".article-next")).y,
  );
  expect((await box(page, ".plot--end")).y).toBeGreaterThan(
    (await box(page, ".footnote")).y,
  );
  await page.goto("/missing/");
  await expect(page.getByText("This page doesn’t exist.")).toBeVisible();
  const path = await page.locator("main .plot-route").getAttribute("d");
  expect(path?.match(/L/g)).toHaveLength(2);
  await expect(
    page.getByRole("main").getByRole("link", { name: "Projects" }),
  ).toHaveAttribute("href", "/projects/");
});

test("keeps readouts, placeholders and interactive targets usable on small screens", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const href of ["/", detail, article]) {
      await page.goto(href);
      await page.evaluate(() => document.fonts.ready);
      const marks = await page
        .locator(".plot-readout")
        .evaluateAll((captions) =>
          captions.map((caption) => {
            const measure = caption.querySelector(".readout-measure")!;
            const seed = caption.querySelector(".readout-seed")!;
            const items = [...measure.children].map((node) =>
              node.getBoundingClientRect(),
            );
            return {
              split:
                measure.getBoundingClientRect().top >
                seed.getBoundingClientRect().top,
              sameLine: Math.abs(items[0].top - items[1].top) < 1,
            };
          }),
        );
      expect(marks.every(({ split, sameLine }) => split && sameLine)).toBe(
        true,
      );
    }
  }

  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto(detail);
  const targets = page.locator(".breadcrumb a, footer a, .header-mark");
  for (const target of await targets.all()) {
    const size = await target.boundingBox();
    expect(size?.width).toBeGreaterThanOrEqual(44);
    expect(size?.height).toBeGreaterThanOrEqual(44);
  }

  await expect(page.locator('a[href="#"]')).toHaveCount(0);
  const decorations = await page
    .locator("[data-placeholder]")
    .evaluateAll((nodes) =>
      nodes.map((node) => getComputedStyle(node).textDecorationLine),
    );
  expect(decorations.every((value) => value === "none")).toBe(true);
  const contact = page.getByRole("link", { name: "Contact details" });
  await expect(contact).toHaveAttribute("href", "/contact/");
  await page.setViewportSize({ width: 1280, height: 900 });
  const contactBox = await contact.boundingBox();
  expect(contactBox!.height).toBeLessThanOrEqual(44);
});

test("traps the mobile menu, restores focus and persists the explicit theme", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  await expect(menu).toBeFocused();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog.getByRole("link", { name: "About" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: "Contact" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();

  const root = page.locator("html");
  await expect(root).toHaveCSS("background-color", "rgb(237, 238, 236)");
  await page.getByRole("radio", { name: "Dark" }).check();
  await expect(root).toHaveCSS("background-color", "rgb(26, 28, 31)");
  await expect(page.locator('meta[data-theme-color="dark"]')).toHaveAttribute(
    "media",
    "all",
  );
  await page.reload();
  await expect(page.getByRole("radio", { name: "Dark" })).toBeChecked();
  await page.getByRole("radio", { name: "System" }).check();
  await expect(root).toHaveCSS("background-color", "rgb(237, 238, 236)");
  const surfaces = await root.evaluate((node) => ({
    scrollbar: getComputedStyle(node).scrollbarColor,
    selection: getComputedStyle(node, "::selection").color,
    caret: getComputedStyle(document.body).caretColor,
  }));
  expect(surfaces).toEqual({
    scrollbar: "rgb(125, 130, 136) rgb(237, 238, 236)",
    selection: "rgb(26, 28, 31)",
    caret: "rgb(138, 83, 0)",
  });
});

test("plots once per page and renders a settled path immediately for reduced motion", async ({
  page,
}) => {
  await page.goto("/");
  const active = page.locator("[data-plot-motion]");
  await active.scrollIntoViewIfNeeded();
  await expect(active).toHaveAttribute("data-drawing", "");
  await page.reload();
  await expect(active).not.toHaveAttribute("data-drawing", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about/");
  await expect(page.locator(".plot-route")).toHaveCSS(
    "stroke-dasharray",
    "none",
  );
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test("ships the three favicon files and a 1200×630 Open Graph image", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.locator('link[rel="icon"][sizes="32x32"]')).toHaveAttribute(
    "href",
    "/icon-32.png",
  );
  await expect(
    page.locator('link[rel="icon"][type="image/svg+xml"]'),
  ).toHaveAttribute("href", "/icon.svg");
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
    "href",
    "/apple-touch-icon.png",
  );
  await expect(
    page.locator('meta[property="og:image"]').first(),
  ).toHaveAttribute("content", /\/opengraph-image/);
  for (const [href, width, height] of [
    ["/icon-32.png", 32, 32],
    ["/apple-touch-icon.png", 180, 180],
    ["/opengraph-image.png", 1200, 630],
  ] as const) {
    const response = await request.get(href);
    expect(response.ok()).toBe(true);
    const png = await response.body();
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([
      width,
      height,
    ]);
  }
});
