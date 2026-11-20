/**
 * The parent of every page object.
 * It stores the Playwright `page` and knows which URL path the page lives at.
 */
export class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {string} path URL path relative to baseURL, for example '/inventory.html'
   */
  constructor(page, path) {
    this.page = page;
    this.path = path;
  }

  /** Opens the page. `baseURL` from playwright.config.js is added automatically. */
  async goto() {
    await this.page.goto(this.path);
  }
}
