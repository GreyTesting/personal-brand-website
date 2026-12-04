import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: "list",
  workers: 4,
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [390, 1280].map((width) => ({
    name: "chromium-" + width,
    use: { browserName: "chromium", viewport: { width, height: 900 } },
  })),
  webServer: {
    command: "npm start",
    env: { PORT: "4173" },
    url: baseURL,
    reuseExistingServer: false,
  },
});
