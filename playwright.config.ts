import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.e2e.ts',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${process.env.PREVIEW_PORT ?? '4173'}`,
    trace: 'retain-on-failure'
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'bun run build && bun run preview',
    env: { NO_COLOR: '1', NODE_NO_WARNINGS: '1' },
    wait: { stdout: /localhost:(?<PREVIEW_PORT>\d+)/ }
  }
});
