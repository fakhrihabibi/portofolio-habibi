import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:4321",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: [
    {
      command: "npm run preview -- --port 4321 --host 127.0.0.1",
      url: "http://127.0.0.1:4321",
      reuseExistingServer: false,
    },
    {
      command: "node tests/csp-server.mjs",
      url: "http://127.0.0.1:4328/",
      reuseExistingServer: false,
    },
  ],
});
