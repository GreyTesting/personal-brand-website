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
  await expect(
    page.getByRole("main").getByText(/it does not verify signatures/i),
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
  ).toContainText("2023-11-14 23:13:20.000 UTC");
  await expect(
    form.getByText("Issued at", { exact: true }).locator(".."),
  ).toContainText("2023-11-14 22:13:20.000 UTC");
  await expect(form.locator("[data-token-status]")).toHaveText(
    "Decoded header and claims.",
  );
  expect(requests).toEqual([]);

  await input.fill("two.parts");
  await decode.click();
  await expect(form.getByRole("alert")).toHaveText(
    "That isn’t a valid token. A token has three parts separated by dots.",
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
