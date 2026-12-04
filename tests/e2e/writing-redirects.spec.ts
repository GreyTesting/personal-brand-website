import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { writing } from "../../src/content/catalog";
import { entryPath } from "../../src/lib/site";

test.use({ javaScriptEnabled: false });

const renamedArticles = [
  { previous: "insight-entry-one", current: "writing-entry-one" },
  { previous: "insight-entry-two", current: "writing-entry-two" },
];

test("legacy Writing pages redirect without JavaScript", async ({
  page,
  request,
}) => {
  const destinations = [
    "/writing/",
    ...writing.map(({ slug }) => entryPath("writing", slug)),
  ];
  const redirects = [
    ...destinations.map((destination) => [
      destination.replace("/writing/", "/insights/"),
      destination,
    ]),
    ...renamedArticles.flatMap(({ previous, current }) =>
      ["/insights/", "/writing/"].map((prefix) => [
        prefix + previous + "/",
        entryPath("writing", current),
      ]),
    ),
  ];

  for (const [legacy, destination] of redirects) {
    const response = await request.get(legacy);
    expect(response.ok()).toBe(true);
    expect(await response.text()).toContain('href="' + destination + '"');

    await page.goto(legacy, { waitUntil: "commit" });
    await expect(page).toHaveURL(destination);
  }

  expect((await request.get("/_redirects")).status()).toBe(404);
  expect((await request.get("/insights/missing-entry/")).status()).toBe(404);
});

test("Cloudflare redirects renamed entries before the generic Writing migration", async () => {
  const rules = (await readFile("out/_redirects", "utf8")).split(/\r?\n/);
  const firstGeneric = rules.findIndex((line) =>
    line.startsWith("/insights/:slug "),
  );
  expect(firstGeneric).toBeGreaterThan(0);
  for (const { previous, current } of renamedArticles) {
    for (const prefix of ["/insights/", "/writing/"]) {
      for (const suffix of ["", "/"]) {
        const rule =
          prefix +
          previous +
          suffix +
          " " +
          entryPath("writing", current) +
          " 301";
        expect(rules.slice(0, firstGeneric)).toContain(rule);
      }
    }
  }
});
