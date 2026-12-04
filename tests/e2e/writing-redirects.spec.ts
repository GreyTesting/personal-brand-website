import { expect, test } from "@playwright/test";

import { writing } from "../../src/content/catalog";
import { entryPath } from "../../src/lib/site";

test.use({ javaScriptEnabled: false });

test("legacy Writing pages redirect without JavaScript", async ({
  page,
  request,
}) => {
  const destinations = [
    "/writing/",
    ...writing.map(({ slug }) => entryPath("writing", slug)),
  ];

  for (const destination of destinations) {
    const legacy = destination.replace("/writing/", "/insights/");
    const response = await request.get(legacy);
    expect(response.ok()).toBe(true);
    expect(await response.text()).toContain('href="' + destination + '"');

    await page.goto(legacy, { waitUntil: "commit" });
    await expect(page).toHaveURL(destination);
  }

  expect((await request.get("/_redirects")).status()).toBe(404);
  expect((await request.get("/insights/missing-entry/")).status()).toBe(404);
});
