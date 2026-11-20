import { BasePage } from './BasePage.js';

/** The products page shown after login: https://www.saucedemo.com/inventory.html */
export class InventoryPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page, '/inventory.html');
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.sortSelect = page.getByTestId('product-sort-container');
  }

  /**
   * Returns the card of a single product, found by its visible name.
   * @param {string} productName
   */
  item(productName) {
    return this.items.filter({ has: this.page.getByText(productName, { exact: true }) });
  }

  /** @param {string} productName */
  addButton(productName) {
    return this.item(productName).getByRole('button', { name: 'Add to cart' });
  }

  /** @param {string} productName */
  removeButton(productName) {
    return this.item(productName).getByRole('button', { name: 'Remove' });
  }

  /** @param {string} productName */
  async addToCart(productName) {
    await this.addButton(productName).click();
  }

  /** @param {string} productName */
  async removeFromCart(productName) {
    await this.removeButton(productName).click();
  }

  /** @param {string} optionValue one of the values in test-data/products.js -> sortOptions */
  async sortBy(optionValue) {
    await this.sortSelect.selectOption(optionValue);
  }
}
