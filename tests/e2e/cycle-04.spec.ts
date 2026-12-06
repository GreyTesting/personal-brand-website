import { expect, test, type Page } from "@playwright/test";

// Cycle 04 · P01 decisions (docs/reports/cycle-04/p01-decisions.md) and
// DESIGN §5, §6, §7.3 and §7.5 as amended for Cycle 04.
test.beforeEach(() => {
  test.skip(test.info().project.name !== "chromium-1280", "Sets viewports.");
});

async function visit(page: Page, path: string, width: number, height = 900) {
  await page.setViewportSize({ width, height });
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

test("§7.5: at 200% text no readout is wider than its box; 100% unchanged", async ({
  page,
}) => {
  const paths = [
    "/",
    "/projects/",
    "/projects/quiet-hours/",
    "/tools/",
    "/writing/reading-logs/",
    "/about/",
    "/missing-page/",
  ];
  for (const width of [320, 360, 1280]) {
    for (const path of paths) {
      await visit(page, path, width);
      await page.evaluate(() => {
        // CSSOM, so the CSP allows it: the reader's 200% text setting.
        document.documentElement.style.fontSize = "200%";
      });
      await page.evaluate(() => document.fonts.ready);
      const overflowing = await page.evaluate(() =>
        [...document.querySelectorAll(".plot-readout")]
          .filter((readout) => readout.scrollWidth > readout.clientWidth + 1)
          .map((readout) => readout.textContent),
      );
      expect(overflowing, path + " " + width).toEqual([]);
    }
  }
});

test("N2: Home's token notes follow the decoded token, quietly, in the same words", async ({
  page,
}) => {
  await visit(page, "/", 1280);
  const home = await page.evaluate(() => {
    const probe = document.createElement("span");
    probe.style.color = "var(--error)";
    document.body.append(probe);
    const error = getComputedStyle(probe).color;
    probe.remove();
    const errored = [...document.querySelectorAll("main *")].filter(
      (element) => getComputedStyle(element).color === error,
    ).length;
    const notes = document.querySelector(".tool-preview .token-notes")!;
    const payload = document
      .getElementById("preview-payload")!
      .closest("section")!;
    return {
      errored,
      after: Boolean(
        payload.compareDocumentPosition(notes) &
        Node.DOCUMENT_POSITION_FOLLOWING,
      ),
      texts: [...notes.querySelectorAll("li")].map((li) => li.textContent),
    };
  });
  expect(home.errored).toBe(0);
  expect(home.after).toBe(true);

  await visit(page, "/tools/token-inspector/", 1280);
  const form = page.getByRole("form", { name: "Token inspector" });
  await form.getByRole("button", { name: "Use the sample token" }).click();
  await form.getByRole("button", { name: "Decode token" }).click();
  const tool = await page
    .locator(".token-notes li")
    .evaluateAll((items) => items.map((li) => li.textContent));
  expect(home.texts).toEqual(tool);
});

test("N3/N4: the detail readout measures the figure and the title is --space-7 below", async ({
  page,
}) => {
  for (const [width, height] of [
    [360, 800],
    [768, 1024],
    [1280, 800],
    [1440, 900],
  ]) {
    for (const slug of ["ledger-of-changes", "quiet-hours", "paper-trail"]) {
      await visit(page, "/projects/" + slug + "/", width, height);
      const result = await page.evaluate(() => {
        const figure = document.querySelector(".project-detail > .plot")!;
        const svg = figure.querySelector("svg")!.getBoundingClientRect();
        const readout = figure
          .querySelector(".plot-readout")!
          .getBoundingClientRect();
        const h1 = document.querySelector("h1")!.getBoundingClientRect();
        return {
          figure: figure.getBoundingClientRect().width,
          svg: svg.width,
          rule: readout.width,
          ruleLeft: readout.left,
          figureLeft: figure.getBoundingClientRect().left,
          gap: h1.top - readout.bottom,
        };
      });
      const label = slug + " " + width;
      // Below 768px the drawing bleeds; the rule spans the figure box.
      expect(
        Math.abs(result.rule - (width < 768 ? result.figure : result.svg)),
        label,
      ).toBeLessThanOrEqual(1);
      expect(
        Math.abs(result.ruleLeft - result.figureLeft),
        label,
      ).toBeLessThanOrEqual(1);
      expect(Math.abs(result.gap - 48), label).toBeLessThanOrEqual(2);
    }
  }
});

test("N5: row readouts always use the two-line form", async ({ page }) => {
  for (const width of [360, 768, 1024, 1280, 1440]) {
    for (const path of [
      "/",
      "/projects/",
      "/tools/",
      "/projects/quiet-hours/",
    ]) {
      await visit(page, path, width);
      const rows = await page.locator(".plot--row").evaluateAll((figures) =>
        figures.map((figure) => {
          const tops = new Set(
            [...figure.querySelectorAll(".readout-seed, .readout-measure")].map(
              (item) => Math.round(item.getBoundingClientRect().top),
            ),
          );
          return {
            lines: tops.size,
            svg: figure.querySelector("svg")!.getBoundingClientRect().width,
            rule: figure.querySelector(".plot-readout")!.getBoundingClientRect()
              .width,
          };
        }),
      );
      expect(rows.length, path).toBeGreaterThan(0);
      for (const row of rows) {
        expect(row.lines, path + " " + width).toBe(2);
        if (width === 1280)
          expect(Math.abs(row.rule - row.svg), path).toBeLessThanOrEqual(1);
      }
    }
  }
});

test("§7.5: one-line readouts keep the spaced separator before the measure", async ({
  page,
}) => {
  for (const path of ["/", "/about/", "/projects/paper-trail/"]) {
    await visit(page, path, 1280);
    const gaps = await page
      .locator(".plot:not(.plot--row) .plot-readout")
      .evaluateAll((readouts) =>
        readouts.map((readout) => {
          const seed = readout
            .querySelector(".readout-seed")!
            .getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(readout.querySelector(".readout-measure")!);
          const measure = range.getClientRects()[0];
          return {
            gap: measure.left - seed.right,
            top: measure.top - seed.top,
          };
        }),
      );
    expect(gaps.length, path).toBeGreaterThan(0);
    // " · " in Martian: three 0.65em advances at 13px, about 25px.
    for (const { gap, top } of gaps) {
      expect(Math.abs(top), path).toBeLessThanOrEqual(1);
      expect(gap, path).toBeGreaterThan(20);
    }
  }
});

test("§7.5 (P01 PR #28 C3): no readout line ends in a separator or splits a number–unit group", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const paths = [
    "/",
    "/projects/",
    "/projects/quiet-hours/",
    "/writing/reading-logs/",
    "/about/",
    "/missing-page/",
  ];
  const cases: [number, string][] = [
    ...[320, 360, 1280].map((width): [number, string] => [width, "200%"]),
    ...[320, 360, 390, 768, 1024, 1280, 1440].map((width): [number, string] => [
      width,
      "100%",
    ]),
  ];
  for (const [width, size] of cases) {
    for (const path of paths) {
      await visit(page, path, width);
      await page.evaluate((size) => {
        document.documentElement.style.fontSize = size;
      }, size);
      await page.evaluate(() => document.fonts.ready);
      const problems = await page.evaluate(() => {
        const found: string[] = [];
        for (const readout of document.querySelectorAll(".plot-readout")) {
          // Every visible character with its line top, in reading order.
          const chars: { char: string; top: number }[] = [];
          const walker = document.createTreeWalker(
            readout,
            NodeFilter.SHOW_TEXT,
          );
          while (walker.nextNode()) {
            const node = walker.currentNode as Text;
            for (let index = 0; index < node.length; index++) {
              const range = document.createRange();
              range.setStart(node, index);
              range.setEnd(node, index + 1);
              const rect = range.getClientRects()[0];
              if (rect && rect.width > 0)
                chars.push({ char: node.data[index], top: rect.top });
            }
          }
          const lines: string[] = [];
          let top = NaN;
          for (const { char, top: charTop } of chars) {
            if (!(Math.abs(charTop - top) < 4)) lines.push("");
            top = charTop;
            lines[lines.length - 1] += char;
          }
          for (const line of lines) {
            const text = line.replaceAll(" ", " ").trim();
            if (/·$/.test(text)) found.push("ends in ·: " + text);
            if (/^·/.test(text)) found.push("starts with ·: " + text);
            if (
              /^×|×$|^(segments|u|of|straight|chamfers?|cuts?|runs:)\b/.test(
                text,
              )
            )
              found.push("split group: " + text);
          }
          // A line never breaks at a no-break space.
          for (const [index, { char }] of chars.entries())
            if (
              char === " " &&
              index > 0 &&
              index < chars.length - 1 &&
              Math.abs(chars[index - 1].top - chars[index + 1].top) > 4
            )
              found.push("broke at a no-break space: " + readout.textContent);
        }
        return found;
      });
      expect(problems, path + " " + width + " " + size).toEqual([]);
    }
  }
});
