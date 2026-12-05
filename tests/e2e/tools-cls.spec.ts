import { expect, test } from "@playwright/test";

// The tools mount only in the browser. While they load, CSS reserves their
// initial height (src/styles/tools.css); this guard fails if those reserved
// heights stop matching the tools.
const tools = [
  { href: "/tools/token-inspector/", input: "Token" },
  { href: "/tools/text-encode/", input: "Text to encode" },
];

for (const { href, input } of tools) {
  for (const width of [360, 1280]) {
    test(
      "mounts " + href + " without shifting the page at " + width + " px",
      async ({ browser, baseURL }) => {
        // Cold load: a fresh context with an empty cache.
        const context = await browser.newContext({
          baseURL,
          viewport: { width, height: 800 },
        });
        try {
          const page = await context.newPage();
          await page.addInitScript(() => {
            const shifts: number[] = [];
            (window as unknown as { __shifts: number[] }).__shifts = shifts;
            new PerformanceObserver((list) => {
              for (const entry of list.getEntries() as (PerformanceEntry & {
                value: number;
                hadRecentInput: boolean;
              })[])
                if (!entry.hadRecentInput) shifts.push(entry.value);
            }).observe({ type: "layout-shift", buffered: true });
          });
          await page.goto(href);
          await expect(
            page.getByRole("textbox", { name: input, exact: true }),
          ).toBeVisible();
          await page.waitForLoadState("networkidle");
          await page.evaluate(
            () => new Promise((resolve) => requestAnimationFrame(resolve)),
          );
          const shifts = await page.evaluate(
            () => (window as unknown as { __shifts: number[] }).__shifts,
          );
          const cls = shifts.reduce((total, value) => total + value, 0);
          console.log(href + " CLS at " + width + " px: " + cls);
          expect(cls).toBeLessThan(0.01);
        } finally {
          await context.close();
        }
      },
    );
  }
}
