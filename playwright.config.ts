import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs'; // NEW

// load variables from .env if the file exists (locally; in CI they come from the environment)
if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html',
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    // API tests talk to the Medusa backend directly
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: process.env.MEDUSA_BACKEND_URL,
        extraHTTPHeaders: {
          'x-publishable-api-key': process.env.MEDUSA_PUBLISHABLE_KEY ?? '',
        },
      },
    },
    {
      name: 'chromium',
      testDir: './tests/e2e',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
