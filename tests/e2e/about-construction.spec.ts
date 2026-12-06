import { expect, test } from "@playwright/test";

// F11b variant B (D-034; docs/brand/f11b-construction.md §2, §6 and P01's
// required changes), measured on the rendered About page.
test.beforeEach(() => {
  test.skip(test.info().project.name !== "chromium-1280", "Sets viewports.");
});

for (const width of [320, 360, 390, 768, 1024, 1280, 1440]) {
  test(`the About figure is a numbered working drawing at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/about/");
    await page.evaluate(() => document.fonts.ready);
    const result = await page.evaluate(() => {
      const block = document.querySelector(".about-construction")!;
      const labels = [...block.querySelectorAll(".construction-labels text")]
        .filter((text) => text.getClientRects().length > 0)
        .map((text) => ({
          text: text.textContent!,
          box: text.getBoundingClientRect().toJSON() as DOMRect,
        }));
      // Visual lines of the construction readout, left to right.
      const rows: { top: number; parts: [number, string][] }[] = [];
      for (const span of block.querySelectorAll(
        ".construction-readout-line > span",
      )) {
        const rect = span.getBoundingClientRect();
        if (!rect.width) continue;
        let row = rows.find(({ top }) => Math.abs(top - rect.top) < 4);
        if (!row) rows.push((row = { top: rect.top, parts: [] }));
        row.parts.push([rect.left, span.textContent!.trim()]);
      }
      const readoutLines = rows
        .sort((a, b) => a.top - b.top)
        .map(({ parts }) =>
          parts
            .sort((a, b) => a[0] - b[0])
            .map(([, text]) => text)
            .join(" "),
        );
      const svg = block.querySelector(".plot-drawing")!.getBoundingClientRect();
      const column = document
        .getElementById("figure-method")!
        .getBoundingClientRect();
      const pens = labels.filter(({ text }) => text.startsWith("pen "));
      const readoutItems = [
        ...block.querySelectorAll(".construction-readout-line > span"),
      ].map((span) => span.getClientRects().length);
      return {
        segments: Number(
          block
            .querySelector(".readout-measure")!
            .textContent!.match(/(\d+)\s+segments/)![1],
        ),
        labels,
        marksHidden: block
          .querySelector(".construction-marks")!
          .getAttribute("aria-hidden"),
        readoutItems,
        notes: [...block.querySelectorAll(".construction-notes li")].length,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        readoutLines,
        pensInside: pens.every(
          ({ box }) =>
            box.left >= svg.left - 0.5 &&
            box.right <= svg.right + 0.5 &&
            box.top >= svg.top - 0.5 &&
            box.bottom <= svg.bottom + 0.5,
        ),
        pens: pens.length,
        svgInColumn:
          svg.left >= column.left - 0.5 &&
          (window.innerWidth >= 1024 || svg.right <= column.right + 0.5),
      };
    });
    const numbers = result.labels
      .map(({ text }) => Number(text))
      .filter(Number.isInteger)
      .sort((a, b) => a - b);
    if (width >= 768)
      expect(numbers).toEqual(
        Array.from({ length: result.segments }, (_, index) => index + 1),
      );
    else expect(numbers).toEqual([]);
    expect(result.labels.map(({ text }) => text)).toEqual(
      expect.arrayContaining(["pen down", "pen up"]),
    );
    for (const [index, { box }] of result.labels.entries())
      for (const other of result.labels.slice(index + 1))
        expect(
          box.left < other.box.right &&
            box.right > other.box.left &&
            box.top < other.box.bottom &&
            box.bottom > other.box.top,
          other.text,
        ).toBe(false);
    expect(result.marksHidden).toBe("true");
    // Every readout item stays whole on one line (P01: no lone items).
    for (const lines of result.readoutItems.filter(Boolean))
      expect(lines).toBe(1);
    // P01 PR #24: no stray separators, pens inside the drawing, and the
    // drawing within the text column.
    // Two lines where the column fits them, else the four-line narrow form.
    expect(result.readoutLines.length).toBe(width <= 360 ? 4 : 2);
    for (const line of result.readoutLines)
      expect(line, line).not.toMatch(/[·,]$/);
    expect(result.pens).toBe(2);
    expect(result.pensInside).toBe(true);
    expect(result.svgInColumn).toBe(true);
    expect(result.notes).toBe(5);
    expect(result.overflow).toBe(false);
  });
}
