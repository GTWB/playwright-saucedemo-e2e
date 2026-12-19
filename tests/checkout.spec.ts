import { test, expect } from '../fixtures/test-fixtures.js';
import { products } from '../test-data/products.js';
import {
  customer,
  checkoutErrors,
  ORDER_COMPLETE_MESSAGE,
  TAX_RATE,
} from '../test-data/checkout.js';

/** Formats a number as the site does, e.g. 3.2 -> "3.20". */
const money = (amount: number): string => amount.toFixed(2);

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage, header, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.addToCart(products.bikeLight.name);
    await header.openCart();
    await cartPage.checkout();
  });

  test('should complete an order when every field is filled in', async ({
    page,
    checkoutPage,
    header,
  }) => {
    await checkoutPage.fillInformation(customer);
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);

    await checkoutPage.finish();

    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkoutPage.completeHeader).toHaveText(ORDER_COMPLETE_MESSAGE);
    await expect(header.cartBadge).toBeHidden();
  });

  test('should show the correct item total, tax and total when two products are bought', async ({
    checkoutPage,
  }) => {
    await checkoutPage.fillInformation(customer);
    await expect(checkoutPage.itemNames).toHaveCount(2);

    const itemTotal = products.backpack.price + products.bikeLight.price;
    const tax = Math.round(itemTotal * TAX_RATE * 100) / 100;
    const total = itemTotal + tax;

    await expect(checkoutPage.subtotalLabel).toHaveText(`Item total: $${money(itemTotal)}`);
    await expect(checkoutPage.taxLabel).toHaveText(`Tax: $${money(tax)}`);
    await expect(checkoutPage.totalLabel).toHaveText(`Total: $${money(total)}`);
  });

  test('should ask for a first name when it is empty', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation({ ...customer, firstName: '' });

    await expect(checkoutPage.errorMessage).toHaveText(checkoutErrors.firstNameRequired);
  });

  test('should ask for a last name when it is empty', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation({ ...customer, lastName: '' });

    await expect(checkoutPage.errorMessage).toHaveText(checkoutErrors.lastNameRequired);
  });

  test('should ask for a postal code when it is empty', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation({ ...customer, postalCode: '' });

    await expect(checkoutPage.errorMessage).toHaveText(checkoutErrors.postalCodeRequired);
  });

  test('should return to the cart when checkout is cancelled', async ({ page, checkoutPage }) => {
    await checkoutPage.cancel();

    await expect(page).toHaveURL(/\/cart\.html$/);
  });
});
