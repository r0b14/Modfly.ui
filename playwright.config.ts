import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests/browser',
  timeout: 60000,
  fullyParallel: false,
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:6020',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command:
        'pnpm --filter storybook exec vite preview --host 127.0.0.1 --port 6020 --outDir storybook-static',
      url: 'http://127.0.0.1:6020',
      reuseExistingServer: !process.env.CI,
      timeout: 60000,
    },
  ],
});
