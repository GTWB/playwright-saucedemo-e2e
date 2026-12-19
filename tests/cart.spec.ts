import { test, expect } from '../fixtures/test-fixtures.js';
import { products } from '../test-data/products.js';

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('should hide the cart badge when nothing has been added', async ({ header }) => {
    await expect(header.cartBadge).toBeHidden();
  });

  test('should update the badge when a product is added', async ({ inventoryPage, header }) => {
    await inventoryPage.addToCart(products.backpack.name);

    await expect(header.cartBadge).toHaveText('1');
    await expect(inventoryPage.removeButton(products.backpack.name)).toBeVisible();
  });

  test('should show the number of products when several are added', async ({
    inventoryPage,
    header,
  }) => {
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.addToCart(products.bikeLight.name);
    await inventoryPage.addToCart(products.onesie.name);

    await expect(header.cartBadge).toHaveText('3');
  });

  test('should hide the badge when the only product is removed', async ({
    inventoryPage,
    header,
  }) => {
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.removeFromCart(products.backpack.name);

    await expect(header.cartBadge).toBeHidden();
    await expect(inventoryPage.addButton(products.backpack.name)).toBeVisible();
  });

  test('should list the added products when the cart is opened', async ({
    inventoryPage,
    cartPage,
    header,
  }) => {
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.addToCart(products.fleeceJacket.name);
    await header.openCart();

    await expect(cartPage.itemNames).toHaveText([
      products.backpack.name,
      products.fleeceJacket.name,
    ]);
  });

  test('should remove a product when Remove is clicked in the cart', async ({
    inventoryPage,
    cartPage,
    header,
  }) => {
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.addToCart(products.bikeLight.name);
    await header.openCart();

    await cartPage.removeItem(products.backpack.name);

    await expect(cartPage.itemNames).toHaveText([products.bikeLight.name]);
    await expect(header.cartBadge).toHaveText('1');
  });

  test('should keep the cart when the page is reloaded', async ({
    page,
    inventoryPage,
    header,
  }) => {
    await inventoryPage.addToCart(products.boltTShirt.name);

    await page.reload();

    await expect(header.cartBadge).toHaveText('1');
  });
});
