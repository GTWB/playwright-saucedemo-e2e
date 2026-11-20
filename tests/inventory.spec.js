import { test, expect } from '../fixtures/test-fixtures.js';
import { PRODUCT_COUNT, sortOptions, expectedOrder } from '../test-data/products.js';

test.describe('Products page', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('should list every product when the page opens', async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(PRODUCT_COUNT);
  });

  // `toHaveText([...])` with a list checks every product, in order,
  // and keeps retrying until the page matches (or the time runs out).

  test('should sort products by name from A to Z when the page opens', async ({
    inventoryPage,
  }) => {
    await expect(inventoryPage.itemNames).toHaveText(expectedOrder.namesAtoZ);
  });

  test('should sort products by name from Z to A when that option is chosen', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy(sortOptions.nameDescending);

    await expect(inventoryPage.itemNames).toHaveText(expectedOrder.namesZtoA);
  });

  test('should sort products by price from low to high when that option is chosen', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy(sortOptions.priceLowToHigh);

    await expect(inventoryPage.itemPrices).toHaveText(expectedOrder.pricesLowToHigh);
  });

  test('should sort products by price from high to low when that option is chosen', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy(sortOptions.priceHighToLow);

    await expect(inventoryPage.itemPrices).toHaveText(expectedOrder.pricesHighToLow);
  });
});
