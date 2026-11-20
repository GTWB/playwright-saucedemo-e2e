import { test, expect } from '../fixtures/test-fixtures.js';
import { users, loginErrors } from '../test-data/users.js';
import { PRODUCTS_PAGE_TITLE } from '../test-data/products.js';

// These tests are about logging in, so they must start logged OUT:
// we replace the saved session with an empty one.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should open the products page when the credentials are valid', async ({
    page,
    loginPage,
    header,
  }) => {
    await loginPage.login(users.standard);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(header.title).toHaveText(PRODUCTS_PAGE_TITLE);
  });

  test('should show an error when the user is locked out', async ({ page, loginPage }) => {
    await loginPage.login(users.lockedOut);

    await expect(loginPage.errorMessage).toHaveText(loginErrors.lockedOut);
    await expect(page).not.toHaveURL(/\/inventory\.html$/);
  });

  test('should show an error when the password is wrong', async ({ loginPage }) => {
    await loginPage.login(users.invalid);

    await expect(loginPage.errorMessage).toHaveText(loginErrors.noMatch);
  });

  test('should ask for a username when the username is empty', async ({ loginPage }) => {
    await loginPage.login({ username: '', password: users.standard.password });

    await expect(loginPage.errorMessage).toHaveText(loginErrors.usernameRequired);
  });

  test('should ask for a password when the password is empty', async ({ loginPage }) => {
    await loginPage.login({ username: users.standard.username, password: '' });

    await expect(loginPage.errorMessage).toHaveText(loginErrors.passwordRequired);
  });

  test('should redirect to the login page when an anonymous user opens the products page', async ({
    page,
    loginPage,
  }) => {
    await page.goto('/inventory.html');

    await expect(page).toHaveURL(/saucedemo\.com\/$/);
    await expect(loginPage.errorMessage).toHaveText(loginErrors.inventoryAccessDenied);
  });
});
