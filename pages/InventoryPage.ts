import type { Locator, Page } from '@playwright/test';
import type { SortOption } from '../test-data/products.js';
import { BasePage } from './BasePage.js';

/** The products page shown after login: https://www.saucedemo.com/inventory.html */
export class InventoryPage extends BasePage {
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly sortSelect: Locator;

  constructor(page: Page) {
    super(page, '/inventory.html');
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.sortSelect = page.getByTestId('product-sort-container');
  }

  /** Returns the card of a single product, found by its visible name. */
  item(productName: string): Locator {
    return this.items.filter({ has: this.page.getByText(productName, { exact: true }) });
  }

  addButton(productName: string): Locator {
    return this.item(productName).getByRole('button', { name: 'Add to cart' });
  }

  removeButton(productName: string): Locator {
    return this.item(productName).getByRole('button', { name: 'Remove' });
  }

  async addToCart(productName: string): Promise<void> {
    await this.addButton(productName).click();
  }

  async removeFromCart(productName: string): Promise<void> {
    await this.removeButton(productName).click();
  }

  /** @param optionValue one of the values in test-data/products.ts -> sortOptions */
  async sortBy(optionValue: SortOption): Promise<void> {
    await this.sortSelect.selectOption(optionValue);
  }
}
