import { setTimeout as delay } from "node:timers/promises";

import { expect, test } from "@playwright/test";
import { parse, type DefaultTreeAdapterTypes } from "parse5";

type ScriptWindow = typeof window & { loadedBootstrapScripts: string[] };

function* scriptSources(node: DefaultTreeAdapterTypes.Node): Iterable<string> {
  if ("tagName" in node && node.tagName === "script") {
    const src = node.attrs.find(({ name }) => name === "src")?.value;
    if (src && !node.attrs.some(({ name }) => name === "nomodule")) yield src;
  }
  if ("childNodes" in node) {
    for (const child of node.childNodes) yield* scriptSources(child);
  }
}

test("runs the framework after the final Flight chunk", async ({
  page,
  request,
}) => {
  const toolHref = "/tools/text-encode/";
  const html = await request.get(toolHref);
  expect(html.ok()).toBe(true);
  const scripts = [...scriptSources(parse(await html.text()))];
  const framework = scripts.filter((src) => src.startsWith("/_next/static/"));
  const lastFlight = scripts
    .filter((src) => src.startsWith("/_site/scripts/"))
    .at(-1);
  if (!lastFlight || framework.length === 0)
    throw new Error("Expected Flight and framework chunks in the export");
  const flight = await request.get(lastFlight);
  expect(await flight.text()).toMatch(/^\s*self\.__next_f\.push\(\[1,/);

  const downloadFinished = new Set<string>();
  const errors: string[] = [];
  page.on("requestfinished", (request) =>
    downloadFinished.add(new URL(request.url()).pathname),
  );
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    const loaded: string[] = [];
    Object.defineProperty(window, "loadedBootstrapScripts", { value: loaded });
    document.addEventListener(
      "load",
      (event) => {
        if (event.target instanceof HTMLScriptElement && event.target.src) {
          loaded.push(new URL(event.target.src).pathname);
        }
      },
      true,
    );
  });

  const { promise: holdFlight, resolve: releaseFlight } =
    Promise.withResolvers<void>();
  let flightHeld = false;
  await page.route("**" + lastFlight, async (route) => {
    flightHeld = true;
    await holdFlight;
    await route.continue();
  });

  try {
    await page.goto(toolHref, { waitUntil: "commit" });
    await expect.poll(() => flightHeld).toBe(true);
    await expect
      .poll(() => framework.filter((src) => !downloadFinished.has(src)))
      .toEqual([]);
    await page.waitForFunction(() => document.readyState === "interactive");

    // Let ready scripts execute while only the final Flight response is still held.
    await delay(250);
    const earlyFramework = await page.evaluate(
      (sources) =>
        (window as ScriptWindow).loadedBootstrapScripts.filter((src) =>
          sources.includes(src),
        ),
      framework,
    );
    expect(
      earlyFramework,
      "framework scripts executed before the final Flight response",
    ).toEqual([]);
  } finally {
    releaseFlight();
  }

  await page.getByRole("textbox", { name: "Text to encode" }).fill("ready");
  await page.getByRole("button", { name: "Encode" }).click();
  await expect(
    page.getByRole("textbox", { name: "Base64 result" }),
  ).toHaveValue("cmVhZHk=");

  const order = await page.evaluate(
    () => (window as ScriptWindow).loadedBootstrapScripts,
  );
  const flightIndex = order.indexOf(lastFlight);
  expect(flightIndex).toBeGreaterThanOrEqual(0);
  for (const src of framework)
    expect(order.indexOf(src), src).toBeGreaterThan(flightIndex);
  expect(errors).toEqual([]);
});
