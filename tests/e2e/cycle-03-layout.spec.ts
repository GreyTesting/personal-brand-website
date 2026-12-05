import { expect, test, type Page } from "@playwright/test";

// Cycle 03 brief §2.1–2.6 acceptance criteria, measured on rendered geometry.
// Each test sets its own viewports, so it runs once (in the 1280 project).
test.beforeEach(() => {
  test.skip(test.info().project.name !== "chromium-1280", "Sets viewports.");
});

async function visit(page: Page, path: string, width: number, height = 900) {
  await page.setViewportSize({ width, height });
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

async function noHorizontalOverflow(page: Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
}

const rowPages = ["/", "/projects/", "/tools/", "/projects/quiet-hours/"];

test("F1: row figures are 176px on desktop and 128px beside the copy on tablet", async ({
  page,
}) => {
  for (const [width, height] of [
    [1024, 176],
    [1280, 176],
    [1440, 176],
    [768, 128],
  ]) {
    for (const path of rowPages) {
      await visit(page, path, width);
      const rows = await page.locator(".entry-row:has(.plot--row)").all();
      expect(rows.length, path).toBeGreaterThan(0);
      for (const row of rows) {
        const box = await row.evaluate((element) => {
          const svg = element.querySelector(".plot--row svg")!;
          const title = element.querySelector(".row-copy :is(h2, h3)")!;
          const summary = element.querySelector(".row-copy p")!;
          return {
            svg: svg.getBoundingClientRect().toJSON(),
            title: title.getBoundingClientRect().toJSON(),
            summary: summary.getBoundingClientRect().toJSON(),
          };
        });
        expect(
          Math.abs(box.svg.height - height),
          path + " " + width,
        ).toBeLessThanOrEqual(1);
        if (width === 768) {
          expect(Math.abs(box.svg.top - box.title.top)).toBeLessThanOrEqual(8);
          expect(box.svg.left).toBeGreaterThan(box.summary.right);
        }
      }
      await noHorizontalOverflow(page);
    }
  }
});

test("F1: a row figure is the same drawing at 360px and 1440px", async ({
  page,
}) => {
  const paths: string[][] = [];
  for (const width of [360, 1440]) {
    await visit(page, "/projects/", width);
    paths.push(
      await page
        .locator(".plot--row .plot-route")
        .evaluateAll((routes) =>
          routes.map((route) => route.getAttribute("d")!),
        ),
    );
  }
  expect(paths[0]).toEqual(paths[1]);
});

test("F6: the breadcrumb leads and the project title is in the first viewport", async ({
  page,
}) => {
  for (const slug of ["ledger-of-changes", "quiet-hours", "paper-trail"]) {
    for (const [width, height] of [
      [1280, 800],
      [1440, 900],
      [768, 1024],
      [360, 800],
    ]) {
      await visit(page, "/projects/" + slug + "/", width, height);
      const geometry = await page.evaluate(() => {
        const crumb = document.querySelector(".project-detail > .breadcrumb")!;
        const figure = document.querySelector(".project-detail > .plot")!;
        const h1 = document.querySelector("h1")!.getBoundingClientRect();
        const firstLine = document
          .querySelector(".project-title h1")!
          .getClientRects()[0];
        const fact = document.querySelector(".fact-sheet dd");
        const range = document.createRange();
        range.selectNodeContents(fact!);
        return {
          crumbFirst: Boolean(
            crumb.compareDocumentPosition(figure) &
            Node.DOCUMENT_POSITION_FOLLOWING,
          ),
          crumbAbove:
            crumb.getBoundingClientRect().bottom <=
            figure.getBoundingClientRect().top,
          top: h1.top + window.scrollY,
          bottom: h1.bottom + window.scrollY,
          titleTop: firstLine.top,
          notice:
            document.querySelector(".synthetic-notice")?.getBoundingClientRect()
              .height ?? 0,
          factTop: range.getClientRects()[0].top,
        };
      });
      // P01 (PR #15, Q2): measure without the synthetic notice, which
      // production never shows.
      geometry.top -= geometry.notice;
      geometry.bottom -= geometry.notice;
      expect(geometry.crumbFirst).toBe(true);
      expect(geometry.crumbAbove).toBe(true);
      if (width === 360)
        expect(geometry.top).toBeLessThanOrEqual(1.25 * height);
      else
        expect(geometry.bottom, slug + " " + width).toBeLessThanOrEqual(height);
      await noHorizontalOverflow(page);
    }
  }
});

test("F8: each Experience step is centred on the rule between two entries", async ({
  page,
}) => {
  for (const width of [360, 768, 1280]) {
    await visit(page, "/experience/", width);
    const result = await page.evaluate(() => {
      const sequence = document.querySelector("[data-sequence]")!;
      const frame = sequence.getBoundingClientRect();
      const d = sequence
        .querySelector(".sequence-drawing path")!
        .getAttribute("d")!;
      // Each step is "V{y} l s s v4 l -s s": its centre is y + s + 2.
      const step = parseFloat(
        getComputedStyle(sequence).getPropertyValue("--sequence-step"),
      );
      const starts = [...d.matchAll(/V(-?[\d.]+) l/g)].map((match) =>
        Number(match[1]),
      );
      const entries = [...sequence.querySelectorAll(".experience-entry")];
      const rules = entries
        .slice(1)
        .map((entry) => entry.getBoundingClientRect().top - frame.top);
      const texts = entries.map((entry) => {
        const box = entry.getBoundingClientRect();
        const style = getComputedStyle(entry);
        return [
          box.top - frame.top + parseFloat(style.paddingTop),
          box.bottom - frame.top - parseFloat(style.paddingBottom),
        ];
      });
      return { step, starts, rules, texts };
    });
    expect(result.starts.length).toBe(result.rules.length);
    result.starts.forEach((start, index) => {
      const centre = start + result.step + 2;
      expect(Math.abs(centre - result.rules[index])).toBeLessThanOrEqual(2);
      for (const [top, bottom] of result.texts) {
        const overlaps = start < bottom && start + 2 * result.step + 4 > top;
        expect(overlaps).toBe(false);
      }
    });
  }
});

test("F8: entries take their content height with a constant row gap", async ({
  page,
}) => {
  for (const width of [360, 768, 1280]) {
    await visit(page, "/experience/", width);
    const result = await page.evaluate(() => {
      const entries = [...document.querySelectorAll(".experience-entry")];
      const probe = document.createElement("div");
      probe.style.blockSize = "var(--row-gap)";
      document.body.append(probe);
      const rowGap = probe.getBoundingClientRect().height;
      probe.remove();
      const gaps = entries.slice(0, -1).map((entry, index) => {
        const last = entry.lastElementChild!.getBoundingClientRect().bottom;
        return entries[index + 1].getBoundingClientRect().top - last;
      });
      return { rowGap, gaps };
    });
    for (const gap of result.gaps)
      expect(Math.abs(gap - result.rowGap), String(width)).toBeLessThanOrEqual(
        2,
      );
  }
});

test("F10: readout rules measure max(figure, readout) and stay on one line from 480px", async ({
  page,
}) => {
  const cases = [
    ["/projects/", ".plot--row"],
    ["/writing/reading-logs/", ".plot--end"],
    ["/missing-page/", ".plot--end"],
    ["/about/", ".plot--hero"],
  ];
  for (const width of [768, 1280, 1440]) {
    for (const [path, selector] of cases) {
      await visit(page, path, width);
      const figures = await page.locator(selector).evaluateAll((elements) =>
        elements.map((figure) => {
          const svg = figure.querySelector("svg")!.getBoundingClientRect();
          const readout = figure.querySelector(".plot-readout")!;
          const rule = readout.getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(readout);
          const tops: number[] = [];
          const walker = document.createTreeWalker(
            readout,
            NodeFilter.SHOW_TEXT,
          );
          while (walker.nextNode()) {
            // F11b: About's construction lines are a deliberate second block.
            if (
              walker.currentNode.parentElement!.closest(".construction-readout")
            )
              continue;
            const text = document.createRange();
            text.selectNodeContents(walker.currentNode);
            for (const rect of text.getClientRects())
              if (
                rect.width &&
                !tops.some((top) => Math.abs(top - rect.top) < 4)
              )
                tops.push(rect.top);
          }
          return {
            figureWidth: svg.width,
            textWidth: range.getBoundingClientRect().width,
            ruleWidth: rule.width,
            ruleLeft: rule.left,
            figureLeft: svg.left,
            lines: tops.length,
            // Row figure columns narrower than 27rem use the deliberate
            // two-line readout rather than overflowing (reported to P01).
            maxLines:
              figure.parentElement!.classList.contains("row-figure") &&
              figure.parentElement!.getBoundingClientRect().width < 432
                ? 2
                : 1,
          };
        }),
      );
      for (const figure of figures) {
        const label = path + " " + width;
        expect(
          Math.abs(
            figure.ruleWidth - Math.max(figure.figureWidth, figure.textWidth),
          ),
          label,
        ).toBeLessThanOrEqual(1);
        expect(
          Math.abs(figure.ruleLeft - figure.figureLeft),
          label,
        ).toBeLessThanOrEqual(1);
        expect(figure.lines, label).toBeLessThanOrEqual(figure.maxLines);
      }
      await noHorizontalOverflow(page);
    }
  }
});

test("F11a: the About figure sits beside how the figures are made", async ({
  page,
}) => {
  await visit(page, "/", 1280);
  const heroPath = await page
    .locator(".plot--hero .plot-route")
    .getAttribute("d");
  for (const width of [360, 768, 1280, 1440]) {
    await visit(page, "/about/", width);
    const result = await page.evaluate(() => {
      const heading = document.getElementById("figure-method")!;
      const figure = document.querySelector(".about-page .plot--hero")!;
      return {
        // F11b (P01 PR #24 C4): below 1024px the method text follows the
        // h2 and the construction block follows the text.
        follows:
          heading.nextElementSibling?.classList.contains(
            "figure-method-text",
          ) === true &&
          heading.nextElementSibling.nextElementSibling ===
            figure.closest(".about-construction"),
        textAbove:
          heading.nextElementSibling!.getBoundingClientRect().bottom <=
          figure.getBoundingClientRect().top,
        delta:
          figure.getBoundingClientRect().top -
          heading.getBoundingClientRect().top,
        path: figure.querySelector(".plot-route")!.getAttribute("d"),
        readoutLeft: figure
          .querySelector(".plot-readout")!
          .getBoundingClientRect().left,
        columnLeft: heading.getBoundingClientRect().left,
        columnWidth: heading.parentElement!.getBoundingClientRect().width,
        figureWidth: figure.getBoundingClientRect().width,
      };
    });
    expect(result.path).toBe(heroPath);
    if (width >= 1024) expect(Math.abs(result.delta)).toBeLessThanOrEqual(4);
    else {
      expect(result.follows).toBe(true);
      expect(result.textAbove).toBe(true);
      // The figure fills the text column (no implicit grid columns).
      expect(
        Math.abs(result.figureWidth - result.columnWidth),
      ).toBeLessThanOrEqual(1);
      // The readout starts at the text column, not in an implicit column.
      expect(
        Math.abs(result.readoutLeft - result.columnLeft),
      ).toBeLessThanOrEqual(1);
    }
    await noHorizontalOverflow(page);
  }
});

test("F5a: the name's baseline lies on a lattice row of the hero figure", async ({
  page,
}) => {
  for (const width of [1024, 1280, 1440]) {
    await visit(page, "/", width);
    const gap = await page.evaluate(() => {
      const h1 = document.querySelector(".opening h1")!;
      const marker = document.createElement("span");
      marker.style.cssText =
        "display:inline-block;width:0;height:0;vertical-align:baseline";
      h1.prepend(marker);
      const baseline = marker.getBoundingClientRect().top;
      marker.remove();
      const svg = document.querySelector(".opening svg") as SVGSVGElement;
      const box = svg.getBoundingClientRect();
      const [, minY, , height] = svg
        .getAttribute("viewBox")!
        .split(" ")
        .map(Number);
      const scale = box.height / height;
      let nearest = Infinity;
      for (let row = 0; row <= height - 1; row++) {
        const y = box.top + (row - minY) * scale;
        nearest = Math.min(nearest, Math.abs(y - baseline));
      }
      return nearest;
    });
    expect(gap, String(width)).toBeLessThanOrEqual(2);
  }
});

test("F5c: the contact close is a quiet lede-sized h2", async ({ page }) => {
  for (const width of [360, 1280]) {
    await visit(page, "/", width);
    const result = await page.evaluate(() => {
      const heading = document.querySelector(".contact-block h2")!;
      const probe = document.createElement("div");
      probe.style.fontSize = "var(--size-lede)";
      document.body.append(probe);
      const lede = getComputedStyle(probe).fontSize;
      probe.remove();
      const style = getComputedStyle(heading);
      return {
        size: style.fontSize,
        lede,
        weight: style.fontWeight,
        link: Boolean(heading.closest("a") ?? heading.querySelector("a")),
      };
    });
    expect(result.size).toBe(result.lede);
    expect(result.weight).toBe("500");
    expect(result.link).toBe(false);
  }
});
