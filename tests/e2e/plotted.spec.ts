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

  await page.goto(detail);
  const detailRoute = page.locator(".plot--detail .plot-route");
  const detailPath = await detailRoute.getAttribute("d");
  expect(detailPath).toBeTruthy();
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const plotted = await box(page, ".plot--detail .plot-drawing");
    expect(plotted.width).toBeCloseTo(width, 0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await expect(detailRoute).toHaveAttribute("d", detailPath!);
  }

  for (const [width, height] of [
    [1280, 800],
    [1440, 900],
    [1440, 1100],
  ]) {
    await page.setViewportSize({ width, height });
    const plotted = await box(page, ".plot--detail .plot-drawing");
    const readout = await box(page, ".plot--detail .plot-readout");
    const title = await box(page, "h1");
    // Cycle 04 N4: the cap is min(52svh, 600px). N3: the readout rule
    // measures the figure (§7.5), not the column.
    expect(plotted.height).toBeCloseTo(Math.min(height * 0.52, 600), 0);
    expect(plotted.x).toBeCloseTo(readout.x, 0);
    expect(plotted.width).toBeCloseTo(readout.width, 0);
    expect(title.y + title.height).toBeLessThan(height);
    await expect(detailRoute).toHaveAttribute("d", detailPath!);
  }
});

test("draws 2 px lattice dots at mobile and desktop scales", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto(detail);
  const drawing = page.locator(".plot--detail .plot-drawing");
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    const { x, y, stroke, background } = await drawing.evaluate((node) => {
      const svg = node as SVGSVGElement;
      // The outer lattice row stays clear of the canonical drawing.
      const point = new DOMPoint(1, 0).matrixTransform(svg.getScreenCTM()!);
      return {
        x: Math.floor(point.x + window.scrollX) - 3,
        y: Math.floor(point.y + window.scrollY) - 3,
        stroke: getComputedStyle(svg.querySelector(".plot-lattice-dots")!)
          .stroke,
        background: getComputedStyle(document.documentElement).backgroundColor,
      };
    });
    const png = await page.screenshot({
      clip: { x, y, width: 7, height: 7 },
      scale: "css",
    });
    const diameter = await page.evaluate(
      async ({ data, stroke, background }) => {
        const image = new Image();
        image.src = "data:image/png;base64," + data;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext("2d")!;
        context.drawImage(image, 0, 0);
        const { data: pixels } = context.getImageData(
          0,
          0,
          image.width,
          image.height,
        );
        const ink = Number(stroke.match(/\d+/)![0]);
        const paper = Number(background.match(/\d+/)![0]);
        let area = 0;
        for (let i = 0; i < pixels.length; i += 4) {
          area += (pixels[i] - paper) / (ink - paper);
        }
        return 2 * Math.sqrt(area / Math.PI);
      },
      { data: png.toString("base64"), stroke, background },
    );
    expect(diameter).toBeGreaterThanOrEqual(1.7);
    expect(diameter).toBeLessThanOrEqual(2.3);
    await expect(drawing.locator(".plot-pen").first()).toHaveCSS(
      "stroke-width",
      "6px",
    );
  }
});

test("sizes navigation targets without uneven labels or wrapped footer rows", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const group of await page
    .locator(".primary-nav .site-links, .footer-navigation .site-links")
    .all()) {
    const metrics = await group.evaluate((list) => {
      const targets = [...list.querySelectorAll("a, span[data-placeholder]")];
      const labels = targets.map((target) => {
        const range = document.createRange();
        range.selectNodeContents(target);
        return range.getBoundingClientRect();
      });
      return {
        gaps: labels
          .slice(1)
          .map((rect, index) => rect.left - labels[index].right),
        linkSizes: targets
          .filter((target) => target.matches("a"))
          .map((target) => {
            const { width, height } = target.getBoundingClientRect();
            return Math.min(width, height);
          }),
      };
    });
    expect(
      Math.max(...metrics.gaps) - Math.min(...metrics.gaps),
    ).toBeLessThanOrEqual(1);
    expect(Math.min(...metrics.linkSizes)).toBeGreaterThanOrEqual(44);
  }
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 800 });
    for (const group of await page
      .locator(".footer-navigation .site-links")
      .all()) {
      const cells = await group
        .locator(":scope > li")
        .evaluateAll((items) =>
          items.map((item) => item.getBoundingClientRect().left),
        );
      expect(cells.length).toBeGreaterThan(1);
      expect(cells[1]).toBeGreaterThan(cells[0]);
      for (const [index, left] of cells.entries())
        expect(left).toBeCloseTo(cells[index % 2], 0);
    }
  }
});

test("gives the Security prose link a 44 px hit area without changing line pitch", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/about/");
  await page.evaluate(() => document.fonts.ready);
  const link = page
    .getByRole("link", { name: "Security", exact: true })
    .and(page.locator("[data-security-method] a"));
  await link.scrollIntoViewIfNeeded();
  const { width, height, upperHit, lowerHit, lineHeight, plainHeight } =
    await link.evaluate((node) => {
      const area = getComputedStyle(node, "::after");
      const width = parseFloat(area.width);
      const height = parseFloat(area.height);
      const rect = node.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const upperHit = document.elementFromPoint(x, y - 21) === node;
      const lowerHit = document.elementFromPoint(x, y + 21) === node;
      const prose = node.parentElement!;
      const lineHeight = prose.getBoundingClientRect().height;
      node.replaceWith(document.createTextNode(node.textContent!));
      return {
        width,
        height,
        upperHit,
        lowerHit,
        lineHeight,
        plainHeight: prose.getBoundingClientRect().height,
      };
    });
  expect(width).toBeGreaterThanOrEqual(44);
  expect(height).toBe(44);
  expect(upperHit && lowerHit).toBe(true);
  expect(lineHeight).toBe(plainHeight);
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
      ".breadcrumb",
      ".plot--detail",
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
          return {
            baseline,
            centre: dot.top + dot.height / 2,
            gap:
              position.getBoundingClientRect().left -
              (dot.left + dot.width / 2),
          };
        }),
      );
    expect(markers).toHaveLength(3);
    const step = width >= 1024 ? 12 : 6;
    const route = await page
      .locator(".sequence-drawing path")
      .getAttribute("d");
    expect(
      route?.match(
        new RegExp("l" + step + " " + step + " v4 l-" + step + " " + step, "g"),
      ),
    ).toHaveLength(2);
    if (width >= 1024)
      for (const { gap } of markers) expect(gap).toBeCloseTo(28, 0);
    for (const { baseline, centre } of markers)
      expect(Math.abs(baseline - centre)).toBeLessThanOrEqual(2);
  }
});

test("puts figures, dates and disclosure controls in the intended places", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("/tools/");
  // Cycle 03 F9: the Tools index lists built tools only.
  await expect(page.locator("main .plot--row")).toHaveCount(2);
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
  // Below 1024 px the footnote is the note: no sidenote and no toggle.
  await expect(
    page.getByRole("complementary", { name: "Sidenote" }),
  ).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Sidenote" })).toHaveCount(0);
  await expect(
    page.getByRole("complementary", { name: "Footnote 1" }),
  ).toBeVisible();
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

test("preserves the mobile header height while the menu script loads", async ({
  browser,
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.route("**/plotted-ui.js", (route) => route.abort());
  await page.goto(detail);
  await expect(
    page.getByRole("button", { name: "Menu", exact: true }),
  ).toBeVisible();
  const initialMain = await box(page, "main");
  await page.unroute("**/plotted-ui.js");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-plotted-ui", "");
  expect((await box(page, "main")).y).toBe(initialMain.y);

  const noScript = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 800 },
  });
  try {
    await noScript.goto(page.url());
    await expect(noScript.locator(".primary-nav")).toBeVisible();
  } finally {
    await noScript.close();
  }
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
  // The menu's last tab stop is its theme control (Cycle 03 F12).
  await expect(dialog.getByRole("radio", { name: "System" })).toBeFocused();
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
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
    "content",
    "Callum Grey, with a plotted line drawing",
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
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

/** Samples the route every frame for half a second. */
async function sampleRoute(page: Page) {
  return page.evaluate(
    () =>
      new Promise<
        {
          offset: string;
          visibility: string;
          drawing: boolean;
          animations: number;
        }[]
      >((resolve) => {
        const route = document.querySelector(
          "[data-plot-motion] .plot-route",
        ) as SVGPathElement;
        const samples: {
          offset: string;
          visibility: string;
          drawing: boolean;
          animations: number;
        }[] = [];
        const start = performance.now();
        const sample = () => {
          const style = getComputedStyle(route);
          samples.push({
            offset: style.strokeDashoffset,
            visibility: style.visibility,
            drawing: route.closest("[data-drawing]") !== null,
            animations: document.getAnimations().length,
          });
          if (performance.now() - start < 500) requestAnimationFrame(sample);
          else resolve(samples);
        };
        requestAnimationFrame(sample);
      }),
  );
}

const pending = (page: Page) =>
  page.evaluate(() => "plotPending" in document.documentElement.dataset);

// Cycle 04 N1: the failsafe applies only to a figure in view at load. A figure
// below the fold (About at 1280×800; the Home hero on a landscape phone) stays
// hidden, however long the reader waits, and plots where the reader meets it.
for (const [name, path, width, height] of [
  ["About at 1280×800", "/about/", 1280, 800],
  ["the Home hero at 844×390", "/", 844, 390],
] as const) {
  test(
    "plots " + name + " when the reader scrolls to it after 2.5 s",
    async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      expect((await box(page, "[data-plot-motion] svg")).y).toBeGreaterThan(
        height,
      );
      await page.waitForTimeout(3000);
      expect(await pending(page)).toBe(true);
      await expect(page.locator("[data-plot-motion] .plot-route")).toHaveCSS(
        "visibility",
        "hidden",
      );
      expect(
        await page.evaluate(
          (key) => sessionStorage.getItem(key),
          "plotted-drawn:" + path,
        ),
      ).toBeNull();

      await page.locator("[data-plot-motion]").scrollIntoViewIfNeeded();
      await expect(page.locator("[data-plot-motion]")).toHaveAttribute(
        "data-drawing",
        "",
      );
      const frames = await sampleRoute(page);
      // It plots from nothing: never a finished figure that is then erased.
      expect(frames[0].offset).not.toBe("0px");
      expect(frames.every((frame) => frame.visibility === "visible")).toBe(
        true,
      );
      expect(frames.some((frame) => frame.animations > 0)).toBe(true);
    },
  );

  test("renders " + name + " complete for reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width, height });
    await page.goto(path);
    expect(await pending(page)).toBe(false);
    await page.waitForTimeout(3000);
    await page.locator("[data-plot-motion]").scrollIntoViewIfNeeded();
    const frames = await sampleRoute(page);
    expect(
      frames.filter(
        (frame) =>
          frame.offset !== "0px" ||
          frame.visibility !== "visible" ||
          frame.drawing ||
          frame.animations,
      ),
    ).toEqual([]);
    await expect(page.locator("[data-plot-motion] .plot-route")).toHaveCSS(
      "stroke-dasharray",
      "none",
    );
  });
}

test("prints a figure that is still waiting below the fold", async ({
  page,
}) => {
  // P04 PR #27 L1: the screen hold must not hide the route on paper.
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/about/");
  await page.waitForTimeout(3000);
  expect(await pending(page)).toBe(true);
  await page.emulateMedia({ media: "print" });
  for (const selector of [
    "[data-plot-motion] .plot-route",
    "[data-plot-motion] .plot-pen",
    "[data-plot-motion] .construction-frame",
    "[data-plot-motion] .construction-marks",
  ])
    await expect(page.locator(selector).first()).toHaveCSS(
      "visibility",
      "visible",
    );
  await page.emulateMedia({ media: "screen" });
  await expect(page.locator("[data-plot-motion] .plot-route")).toHaveCSS(
    "visibility",
    "hidden",
  );
});

test("never un-draws a figure that the failsafe has already shown", async ({
  page,
}) => {
  // F2: a reader who stops with the figure in view but under half visible
  // gets the finished figure after 2.5 s. Scrolling it fully into view later
  // must not erase it to plot again.
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/");
  const figure = await box(page, "[data-plot-motion] svg");
  await page.evaluate(
    (top) => window.scrollTo(0, top),
    figure.y - 390 + figure.height * 0.25,
  );
  await expect.poll(() => pending(page), { timeout: 5000 }).toBe(false);
  expect(
    await page.evaluate(() => sessionStorage.getItem("plotted-drawn:/")),
  ).toBe("1");

  await page.locator("[data-plot-motion]").scrollIntoViewIfNeeded();
  const frames = await sampleRoute(page);
  expect(frames.length).toBeGreaterThan(5);
  expect(
    frames.filter(
      (frame) =>
        frame.offset !== "0px" ||
        frame.visibility !== "visible" ||
        frame.drawing ||
        frame.animations,
    ),
  ).toEqual([]);
});

test("shows the finished figure when the figure script never runs", async ({
  page,
}) => {
  // The failsafe still covers a figure in view at load.
  await page.route("**/plotted-ui.js", (route) => route.abort());
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  expect(await pending(page)).toBe(true);
  await expect.poll(() => pending(page), { timeout: 5000 }).toBe(false);
  await expect(page.locator("[data-plot-motion] .plot-route")).toHaveCSS(
    "visibility",
    "visible",
  );
});

test("renders the figure complete without IntersectionObserver", async ({
  page,
}) => {
  await page.addInitScript(() => {
    // @ts-expect-error: simulate a browser without IntersectionObserver.
    delete window.IntersectionObserver;
  });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/about/");
  expect(await pending(page)).toBe(false);
  await page.locator("[data-plot-motion]").scrollIntoViewIfNeeded();
  const frames = await sampleRoute(page);
  expect(
    frames.filter(
      (frame) =>
        frame.offset !== "0px" ||
        frame.visibility !== "visible" ||
        frame.drawing ||
        frame.animations,
    ),
  ).toEqual([]);
});

test("holds and plots a figure reached by client navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/writing/");
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page).toHaveURL(/\/about\/$/);
  // Cycle 03 F11a: the About figure sits beside "How the figures are made",
  // below the fold, and plots once it is at least half visible.
  await page.locator("[data-plot-motion]").scrollIntoViewIfNeeded();
  await expect(page.locator("[data-plot-motion]")).toHaveAttribute(
    "data-drawing",
    "",
  );
});

async function noteGeometry(page: Page) {
  return page.evaluate(() => {
    const reference = document.querySelector("#sidenote-reference")!;
    const note = document.querySelector("#article-sidenote")!;
    const range = document.createRange();
    range.selectNodeContents(note);
    return {
      referenceLine: reference.getClientRects()[0].top,
      noteLine: range.getClientRects()[0].top,
      noteLeft: note.getBoundingClientRect().left,
      paragraphRight: reference.closest("p")!.getBoundingClientRect().right,
    };
  });
}

/** Enter on the visible "Note 1" must land on a visible note, and Back returns. */
async function followNote(page: Page, note: string, reference: string) {
  const link = page.getByRole("link", { name: "Note 1" });
  await expect(link).toHaveCount(1);
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(note + "$"));
  await expect(page.locator(note)).toBeVisible();
  await expect(page.locator(note)).toBeInViewport();
  await page
    .locator(note)
    .getByRole("link", { name: "Back to note reference" })
    .press("Enter");
  await expect(page).toHaveURL(new RegExp(reference + "$"));
  await expect(page.locator(reference)).toBeVisible();
}

for (const javaScriptEnabled of [true, false]) {
  test(
    "puts one note beside its reference from 1024 px and one footnote below, " +
      (javaScriptEnabled ? "with" : "without") +
      " JavaScript",
    async ({ browser, baseURL }) => {
      const context = await browser.newContext({ baseURL, javaScriptEnabled });
      const page = await context.newPage();
      try {
        for (const width of [1024, 1280, 1440]) {
          await page.setViewportSize({ width, height: 900 });
          await page.goto(article);
          const geometry = await noteGeometry(page);
          expect(
            Math.abs(geometry.noteLine - geometry.referenceLine),
          ).toBeLessThanOrEqual(8);
          expect(geometry.noteLeft).toBeGreaterThan(geometry.paragraphRight);
          // One note, in layout and in the accessibility tree.
          await expect(page.locator("#article-footnote")).toBeHidden();
          const snapshot = await page.locator("article").ariaSnapshot();
          expect(snapshot).not.toContain("Footnote 1");
          expect(snapshot.match(/complementary "Sidenote"/g)).toHaveLength(1);
          expect(snapshot.match(/link "Note 1"/g)).toHaveLength(1);
          await followNote(page, "#article-sidenote", "#sidenote-reference");
        }

        for (const width of [390, 768]) {
          await page.setViewportSize({ width, height: 900 });
          await page.goto(article);
          await expect(page.locator("#article-sidenote")).toBeHidden();
          const snapshot = await page.locator("article").ariaSnapshot();
          expect(snapshot).not.toContain("Sidenote");
          expect(snapshot.match(/complementary "Footnote 1"/g)).toHaveLength(1);
          expect(snapshot.match(/link "Note 1"/g)).toHaveLength(1);
          await followNote(page, "#article-footnote", "#footnote-reference");
        }
      } finally {
        await context.close();
      }
    },
  );
}

test("rings a focused note in the accent", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(article);
  await page.getByRole("link", { name: "Note 1" }).press("Enter");
  const note = page.locator("#article-sidenote");
  await expect(note).toBeFocused();
  await expect(note).toHaveCSS("outline-style", "solid");
  await expect(note).toHaveCSS("outline-width", "2px");
});

test("contains scrolling inside the open mobile menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.locator("#mobile-menu")).toHaveCSS(
    "overscroll-behavior-y",
    "contain",
  );
});

// Cycle 04 N6: a readout below the fold (the Home hero on a landscape phone,
// About at 1280×800) has its typeface before the reader arrives. About's
// construction labels already triggered the old intersection fetch early, so
// the Home case is the one that proves the change.
for (const [path, width, height] of [
  ["/", 844, 390],
  ["/about/", 1280, 800],
] as const) {
  test(
    "loads the readout typeface on page load at " +
      path +
      " " +
      width +
      "×" +
      height,
    async ({ page }) => {
      await page.setViewportSize({ width, height });
      const fonts: string[] = [];
      page.on("request", (request) => {
        if (request.url().endsWith("/fonts/martian-mono-latin.woff2"))
          fonts.push(request.url());
      });
      await page.goto(path, { waitUntil: "load" });
      expect((await box(page, "main .plot-readout")).y).toBeGreaterThan(height);
      await expect
        .poll(() =>
          page.evaluate(() =>
            Array.from(document.fonts).some(
              (face) =>
                face.family === "Martian Mono" && face.status === "loaded",
            ),
          ),
        )
        .toBe(true);
      expect(fonts).toHaveLength(1);
      await page.locator("main .plot-readout").first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      expect(fonts).toHaveLength(1);
    },
  );
}
