import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  workers: 1,
  globalSetup: "./e2e/global-setup.ts",
  reporter: [["list"]],
  use: {
    ...devices["Desktop Chrome"],
    viewport: { width: 1440, height: 900 },
    baseURL: "http://localhost:5174",
    trace: "retain-on-failure",
  },
  webServer: [
    { command: "./e2e/backend.sh", url: "http://localhost:8001/up", timeout: 120_000 },
    { command: "npm run dev -- --port 5174 --strictPort", url: "http://localhost:5174", timeout: 120_000, env: { VITE_API_URL: "http://localhost:8001/api" } },
  ],
});
