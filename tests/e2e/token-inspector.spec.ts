import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

function segment(payload: Record<string, unknown>) {
  return Buffer.from(JSON.stringify(payload)).toString("base64url");
}

test("decodes synthetic claims locally and clears results on errors", async ({
  page,
}) => {
  await page.goto("/tools/");
  await page
    .getByRole("link", { name: "Token inspector", exact: true })
    .click();
  const form = page.getByRole("form", { name: "Token inspector" });
  const input = form.getByRole("textbox", { name: "Token", exact: true });
  const decode = form.getByRole("button", { name: "Decode token" });
  await expect(input).toBeVisible();
  await expect(form.getByRole("heading", { name: "Payload" })).toHaveCount(0);
  for (const line of [
    "Runs entirely in your browser. Nothing is sent or stored.",
    "Decoding is not verification. This tool reads what a token says; it doesn’t check the signature or tell you whether any system would accept it.",
    "Don’t paste production tokens or other credentials, even here. Use a test token or the sample.",
  ])
    await expect(
      page.getByRole("main").getByText(line, { exact: true }),
    ).toBeVisible();

  await decode.click();
  await expect(form.locator("[data-token-status]")).toHaveText(
    "Paste a token to decode it.",
  );
  await expect(form.getByRole("alert")).toHaveCount(0);
  await expect(input).toBeFocused();
  await form.getByRole("button", { name: "Use the sample token" }).click();
  await expect(input).not.toHaveValue("");

  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));

  await input.fill(
    [
      segment({ alg: "none", typ: "JWT" }),
      segment({ sub: "demo-user", iat: 1700000000, exp: 1700003600 }),
      "",
    ].join("."),
  );
  await decode.click();
  await expect(form.getByRole("region", { name: "Header" })).toContainText(
    '"alg": "none"',
  );
  await expect(form.getByRole("region", { name: "Payload" })).toContainText(
    '"sub": "demo-user"',
  );
  await expect(
    form.getByText("Expires", { exact: true }).locator(".."),
  ).toContainText("2023-11-14 23:13:20 UTC");
  await expect(
    form.getByText("Issued at", { exact: true }).locator(".."),
  ).toContainText("2023-11-14 22:13:20 UTC");
  await expect(form.locator("[data-token-status]")).toHaveText(
    "Decoded header and claims. Notes: Unsecured, Expired.",
  );
  await expect(
    form.getByRole("region", { name: "Notes" }).getByRole("listitem"),
  ).toHaveText([
    'Unsecured. The header declares "alg": "none": no signature protects this token, so anyone who handles it can change its contents without detection.',
    /^Expired\. Its exp claim is 2023-11-14 23:13:20 UTC, \d+ years ago by this device’s clock\.$/,
  ]);
  expect(requests).toEqual([]);

  // A signed token with a future exp has nothing to note.
  await input.fill(
    [
      segment({ alg: "HS256", typ: "JWT" }),
      segment({ sub: "demo-user", exp: 4102444800 }),
      Buffer.from("synthetic").toString("base64url"),
    ].join("."),
  );
  await decode.click();
  await expect(form.getByRole("region", { name: "Payload" })).toBeVisible();
  await expect(form.getByRole("region", { name: "Notes" })).toHaveCount(0);
  await expect(form.locator("[data-token-status]")).toHaveText(
    "Decoded header and claims.",
  );

  await input.fill("two.parts");
  await decode.click();
  await expect(form.getByRole("alert")).toHaveText(
    "That isn’t a valid token. A token has three parts separated by dots, and this has 2.",
  );
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(input).toBeFocused();
  for (const [colorScheme, errorColor] of [
    ["dark", "rgb(240, 138, 128)"],
    ["light", "rgb(168, 50, 45)"],
  ] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(input).toHaveCSS("border-top-color", errorColor);
    await expect(form.getByRole("alert")).toHaveCSS("color", errorColor);
  }
  await expect(form.getByRole("heading", { name: "Payload" })).toHaveCount(0);
  await input.fill("x".repeat(16385));
  await decode.click();
  await expect(form.getByRole("alert")).toHaveText(
    "Enter a token up to 16 KB.",
  );
  expect(requests).toEqual([]);

  const axe = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(axe.violations).toEqual([]);
});

test("available tools provide a fallback when JavaScript is disabled", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  });
  try {
    const page = await context.newPage();
    for (const href of ["/tools/token-inspector/", "/tools/text-encode/"]) {
      await page.goto(href);
      await expect(
        page.getByText("This tool runs in your browser and needs JavaScript."),
      ).toBeVisible();
      await expect(page.getByText("Loading the tool…")).toHaveCount(0);
    }
  } finally {
    await context.close();
  }
});

const probe = "privacy-probe-7f3a91";
const probeToken = [
  segment({ alg: "HS256", typ: "JWT" }),
  segment({
    sub: probe,
    scope: "read:" + "x".repeat(600),
    aud: "https://example.com/" + "segment/".repeat(80),
    exp: 4102444800,
  }),
  Buffer.from("synthetic-signature").toString("base64url"),
].join(".");

test("keeps the pasted token in the tab: no requests, storage or console output", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const writes: string[] = [];
    (window as unknown as { __writes: string[] }).__writes = writes;
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key: string, value: string) {
      writes.push("storage " + key + "=" + value);
      return setItem.call(this, key, value);
    };
    const open = indexedDB.open.bind(indexedDB);
    indexedDB.open = (name: string, version?: number) => {
      writes.push("indexedDB " + name);
      return open(name, version);
    };
  });
  await page.goto("/tools/token-inspector/");
  const form = page.getByRole("form", { name: "Token inspector" });
  const input = form.getByRole("textbox", { name: "Token", exact: true });
  await expect(input).toBeEditable();
  const before = await page.evaluate(() => ({
    writes: [...(window as unknown as { __writes: string[] }).__writes],
    cookie: document.cookie,
  }));

  const requests: string[] = [];
  const consoleOutput: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  page.on("console", (message) => consoleOutput.push(message.text()));

  // Pasted as an Authorization header value, wrapped by a terminal.
  await input.fill(
    "Bearer " + probeToken.slice(0, 40) + "\n" + probeToken.slice(40),
  );
  await form.getByRole("button", { name: "Decode token" }).click();
  await expect(form.getByRole("region", { name: "Payload" })).toContainText(
    probe,
  );

  expect(requests).toEqual([]);
  expect(consoleOutput).toEqual([]);
  const after = await page.evaluate(async () => ({
    writes: [...(window as unknown as { __writes: string[] }).__writes],
    cookie: document.cookie,
    local: JSON.stringify({ ...localStorage }),
    session: JSON.stringify({ ...sessionStorage }),
    databases: (await indexedDB.databases()).map((db) => db.name),
  }));
  expect(after.writes).toEqual(before.writes);
  expect(after.cookie).toBe(before.cookie);
  expect(after.local + after.session).not.toContain(probe);
  expect(after.databases).toEqual([]);

  // Long claims wrap inside the result instead of scrolling sideways.
  const overflow = await page.evaluate(() => ({
    page: document.documentElement.scrollWidth - window.innerWidth,
    blocks: Array.from(
      document.querySelectorAll(".token-output pre"),
      (pre) => pre.scrollWidth - pre.clientWidth,
    ),
  }));
  expect(overflow.page).toBeLessThanOrEqual(0);
  expect(overflow.blocks.every((extra) => extra <= 0)).toBe(true);
});

test("offers a next step when the clipboard refuses the result", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => Promise.reject(new Error("Denied")) },
    });
  });
  await page.goto("/tools/token-inspector/");
  const form = page.getByRole("form", { name: "Token inspector" });
  await form.getByRole("button", { name: "Use the sample token" }).click();
  await form.getByRole("button", { name: "Decode token" }).click();
  await form.getByRole("button", { name: "Copy result" }).click();
  await expect(form.getByRole("status").last()).toHaveText(
    "Couldn’t copy. Select the result and copy it manually.",
  );
});

test("the Home showcase shows the sample token’s notes", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto("/");
  // The value the note is about never breaks across lines.
  const code = page.locator('[data-note="unsecured"] code');
  expect(
    await code.evaluate((element) => element.getClientRects().length),
  ).toBe(1);
  const notes = page
    .getByRole("region", { name: "Notes" })
    .getByRole("listitem");
  await expect(notes).toHaveCount(2);
  await expect(notes.first()).toContainText(/^Unsecured\./);
  await expect(notes.last()).toContainText(
    /^Expired\. Its exp claim is 2023-11-14 23:13:20 UTC, \d+ years ago/,
  );
});

for (const width of [360, 1280]) {
  test(
    "mounts the token inspector without shifting the page at " + width + " px",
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
        await page.goto("/tools/token-inspector/");
        await expect(
          page.getByRole("textbox", { name: "Token", exact: true }),
        ).toBeVisible();
        await page.waitForLoadState("networkidle");
        await page.evaluate(
          () => new Promise((resolve) => requestAnimationFrame(resolve)),
        );
        const shifts = await page.evaluate(
          () => (window as unknown as { __shifts: number[] }).__shifts,
        );
        const cls = shifts.reduce((total, value) => total + value, 0);
      console.log("/tools/token-inspector/ CLS at " + width + " px: " + cls);
        expect(cls).toBeLessThan(0.01);
      } finally {
        await context.close();
      }
    },
  );
}
