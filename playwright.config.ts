import { defineConfig } from '@playwright/test';

/**
 * Smoke tests against a production build:  pnpm build && pnpm test:e2e
 * Set BASE_URL to test a server that is already running.
 */
const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:3210';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  workers: 4,
  reporter: 'line',
  use: {
    baseURL,
    // Most tests are a visitor who has already answered the cookie question.
    storageState: {
      cookies: [
        {
          name: 'labserve-consent',
          value: 'rejected',
          domain: new URL(baseURL).hostname,
          path: '/',
          expires: -1,
          httpOnly: false,
          secure: false,
          sameSite: 'Lax',
        },
      ],
      origins: [],
    },
  },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: 'pnpm start --hostname 127.0.0.1 --port 3210',
        url: baseURL,
        reuseExistingServer: false,
      },
});
