import type { Page } from '@playwright/test';

/**
 * The parent of every page object.
 * It stores the Playwright `page` and knows which URL path the page lives at.
 */
export class BasePage {
  readonly page: Page;
  /** URL path relative to baseURL, for example '/inventory.html'. */
  readonly path: string;

  constructor(page: Page, path: string) {
    this.page = page;
    this.path = path;
  }

  /** Opens the page. `baseURL` from playwright.config.ts is added automatically. */
  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }
}
