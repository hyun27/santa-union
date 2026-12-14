import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // GitHub Pages와 같은 방식으로 확인: 빌드한 정적 파일(out/)을 파일 서버로 연다
  webServer: {
    command: `npm run build && npx serve out -l ${PORT} --no-port-switching`,
    url: `http://localhost:${PORT}/ko/`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
