import { test as setup, expect } from '../fixtures/test-fixtures.js';
import { users } from '../test-data/users.js';
import { STORAGE_STATE } from '../playwright.config.js';

/**
 * Runs once, before every other test (see "projects" in playwright.config.js).
 * It logs in as standard_user and saves the cookies and local storage to a file,
 * so the other tests can start already logged in and do not repeat the login steps.
 */
setup('log in as standard_user and save the session', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard);

  await expect(page).toHaveURL(/\/inventory\.html$/);

  await page.context().storageState({ path: STORAGE_STATE });
});
