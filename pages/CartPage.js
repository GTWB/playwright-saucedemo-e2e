import { BasePage } from './BasePage.js';

/** The shopping cart: https://www.saucedemo.com/cart.html */
export class CartPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page, '/cart.html');
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByTestId('checkout');
  }

  /** @param {string} productName */
  item(productName) {
    return this.items.filter({ has: this.page.getByText(productName, { exact: true }) });
  }

  /** @param {string} productName */
  async removeItem(productName) {
    await this.item(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
