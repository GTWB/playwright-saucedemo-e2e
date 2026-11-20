import { test, expect } from '../fixtures/test-fixtures.js';
import { products } from '../test-data/products.js';

test.describe('Side menu', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('should return to the login page when the user logs out', async ({
    page,
    header,
    loginPage,
  }) => {
    await header.logout();

    await expect(page).toHaveURL(/saucedemo\.com\/$/);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('should empty the cart when the app state is reset', async ({ inventoryPage, header }) => {
    await inventoryPage.addToCart(products.backpack.name);
    await expect(header.cartBadge).toHaveText('1');

    await header.resetAppState();

    await expect(header.cartBadge).toBeHidden();
  });

  test('should open the products page when All Items is clicked in the cart', async ({
    page,
    header,
  }) => {
    await header.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);

    await header.goToAllProducts();

    await expect(page).toHaveURL(/\/inventory\.html$/);
  });
});
