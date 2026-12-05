import { expect, test, type Page } from "@playwright/test";

import { tools } from "../../src/tools/manifest";

// Cycle 03 brief §2.7–2.8 acceptance criteria (F9, F12–F18, Next article).
test.beforeEach(() => {
  test.skip(test.info().project.name !== "chromium-1280", "Sets viewports.");
});

async function visit(page: Page, path: string, width = 1280) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

test("F9: the Tools index states the privacy line once and lists built tools", async ({
  page,
  request,
}) => {
  await visit(page, "/tools/");
  const text = await page.locator("main").innerText();
  expect(
    text.split("Runs entirely in your browser. Nothing is sent or stored.")
      .length - 1,
  ).toBe(1);
  const links = await page
    .locator("main .row-link")
    .evaluateAll((anchors) =>
      anchors.map((anchor) => anchor.getAttribute("href")!),
    );
  expect(links).toHaveLength(
    tools.filter((tool) => tool.status === "available").length,
  );
  for (const href of links)
    expect((await request.get(href)).status()).toBe(200);
  await expect(
    page.locator("main [data-placeholder]", { hasText: "Text hasher" }),
  ).toHaveCount(0);
});

test("F12: the mobile menu carries secondary links and the theme control", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "/", 390);
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  const close = dialog.getByRole("button", { name: "Close" });
  // The Menu click leaves the pointer over Close; measure its resting colour.
  await page.mouse.move(0, 600);
  const ink = await page.evaluate(() => {
    const probe = document.createElement("span");
    probe.style.color = "var(--ink)";
    document.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });
  await expect(close).toHaveCSS("color", ink);
  for (const target of [
    dialog.getByRole("link", { name: "Security" }),
    dialog.getByRole("link", { name: "Colophon" }),
    ...["Dark", "Light", "System"].map((name) =>
      dialog.locator("label", { hasText: name }),
    ),
  ]) {
    const box = (await target.boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(44);
    expect(box.width).toBeGreaterThanOrEqual(44);
  }
  await expect(dialog.getByRole("radio")).toHaveCount(3);
  // P01 (PR #19): the theme labels' text aligns with Security and Colophon.
  const lefts = await dialog.evaluate((menu) => {
    const textLeft = (element: Element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getClientRects()[0].left;
    };
    return [
      textLeft(menu.querySelector('a[href="/security/"]')!),
      textLeft(menu.querySelector(".theme-control label span")!),
    ];
  });
  expect(Math.abs(lefts[0] - lefts[1])).toBeLessThanOrEqual(1);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);

  // Choosing a theme in the menu keeps the footer control in step.
  await dialog.getByRole("radio", { name: "Dark" }).check();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.keyboard.press("Escape");
  await expect(
    page.locator('footer input[name="theme"][value="dark"]'),
  ).toBeChecked();
});

test("F13: Projects and Writing open with a one-line intro", async ({
  page,
}) => {
  for (const path of ["/projects/", "/writing/"]) {
    await visit(page, path);
    const next = await page
      .locator("main h1")
      .evaluate((heading) => heading.nextElementSibling?.tagName);
    expect(next).toBe("P");
  }
});

test("F14: project types display as labels", async ({ page }) => {
  for (const path of ["/", "/projects/", "/projects/ledger-of-changes/"]) {
    await visit(page, path);
    const values = await page
      .locator(".project-meta li, .fact-sheet dd")
      .allInnerTexts();
    for (const type of ["software", "system", "research"])
      expect(values.map((value) => value.trim())).not.toContain(type);
  }
});

test("F15: inline code in prose is 0.9 of the body size", async ({ page }) => {
  await visit(page, "/colophon/");
  const sizes = await page
    .locator("p code")
    .first()
    .evaluate((code) => ({
      code: parseFloat(getComputedStyle(code).fontSize),
      text: parseFloat(getComputedStyle(code.closest("p")!).fontSize),
    }));
  expect(Math.abs(sizes.code - 0.9 * sizes.text)).toBeLessThanOrEqual(0.05);
});

test("F16: end-of-page links name the next page", async ({ page }) => {
  await visit(page, "/about/");
  await expect(
    page
      .locator("main")
      .getByRole("link", { name: "Next: Experience", exact: true }),
  ).toHaveCount(1);
  await visit(page, "/experience/");
  await expect(
    page
      .locator("main")
      .getByRole("link", { name: "Next: Projects", exact: true }),
  ).toHaveCount(1);
});

test("F17: Home sections render without content-visibility", async ({
  page,
}) => {
  await visit(page, "/", 360);
  const values = await page
    .locator("main > *")
    .evaluateAll((sections) =>
      sections.map((section) => getComputedStyle(section).contentVisibility),
    );
  expect(values.every((value) => value === "visible")).toBe(true);
});

test("F18: colour transitions use ease at --dur-state", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await visit(page, "/");
  const link = page.locator(".site-header a").first();
  await expect(link).toHaveCSS("transition-timing-function", "ease");
  await expect(link).toHaveCSS("transition-duration", "0.1s");
});

test("Next article sits 48px below the end-figure readout", async ({
  page,
}) => {
  await visit(page, "/writing/reading-logs/");
  const gap = await page.evaluate(
    () =>
      document.querySelector(".article-next h2")!.getBoundingClientRect().top -
      document
        .querySelector(".plot--end .plot-readout")!
        .getBoundingClientRect().bottom,
  );
  expect(Math.abs(gap - 48)).toBeLessThanOrEqual(2);
});

test("item 13: each project page shares a card drawn from its own figure", async ({
  page,
  request,
}) => {
  const bodies = new Set<string>();
  for (const slug of ["ledger-of-changes", "quiet-hours", "paper-trail"]) {
    const path = "/projects/" + slug + "/";
    await page.goto(path);
    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    const expected = new URL(path + "og.png", canonical!).href;
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      expected,
    );
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
      "content",
      new RegExp("“" + slug + "”"),
    );
    const response = await request.get(path + "og.png");
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toBe("image/png");
    const png = await response.body();
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    bodies.add(png.toString("base64"));
  }
  expect(bodies.size).toBe(3);
});
