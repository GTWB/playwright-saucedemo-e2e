// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Where the logged-in session is saved by tests/auth.setup.js.
 * Every test in the "chromium" project starts already logged in, thanks to this file.
 */
export const STORAGE_STATE = '.auth/user.json';

const isCI = !!process.env.CI;

export default defineConfig({
  // Folder that contains the tests.
  testDir: './tests',

  // Run test files, and the tests inside them, in parallel.
  fullyParallel: true,

  // Fail the CI build if someone accidentally leaves `test.only` in the code.
  forbidOnly: isCI,

  // Retry failing tests on CI only (the network can be unreliable there).
  retries: isCI ? 2 : 0,

  // One worker on CI keeps the run predictable; locally Playwright picks a sensible number.
  workers: isCI ? 1 : undefined,

  // Reporters: what Playwright prints and saves after a run.
  reporter: isCI
    ? [['list'], ['github'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'never' }]],

  // Settings shared by every test.
  use: {
    baseURL: 'https://www.saucedemo.com',

    // saucedemo.com marks its elements with `data-test="..."`,
    // so `page.getByTestId('login-button')` finds `data-test="login-button"`.
    testIdAttribute: 'data-test',

    // Evidence collected when something goes wrong.
    // Locally there are no retries, so keep the trace of any failed test;
    // on CI record it on the first retry to keep the run fast.
    trace: isCI ? 'on-first-retry' : 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    // 1. Logs in once and saves the session to STORAGE_STATE.
    {
      name: 'setup',
      testMatch: /.*\.setup\.js/,
    },

    // 2. The real tests. They wait for "setup" and reuse its saved session.
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: STORAGE_STATE,
      },
      dependencies: ['setup'],
    },
  ],
});
