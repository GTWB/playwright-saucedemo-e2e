import type { Locator, Page } from '@playwright/test';
import type { CustomerDetails } from '../test-data/checkout.js';
import { BasePage } from './BasePage.js';

/**
 * The three checkout steps:
 *   1. "Your Information"  -> /checkout-step-one.html
 *   2. "Overview"          -> /checkout-step-two.html
 *   3. "Complete!"         -> /checkout-complete.html
 *
 * They are kept in one class because a test always walks through them in order.
 */
export class CheckoutPage extends BasePage {
  // Step 1: Your Information
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;

  // Step 2: Overview
  readonly itemNames: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;

  // Step 3: Complete
  readonly completeHeader: Locator;

  constructor(page: Page) {
    super(page, '/checkout-step-one.html');

    // Step 1: Your Information
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.cancelButton = page.getByTestId('cancel');
    this.errorMessage = page.getByTestId('error');

    // Step 2: Overview
    this.itemNames = page.getByTestId('inventory-item-name');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');

    // Step 3: Complete
    this.completeHeader = page.getByTestId('complete-header');
  }

  /**
   * Fills in step 1 and clicks "Continue".
   * Leave a field as an empty string to test the validation messages.
   */
  async fillInformation({ firstName, lastName, postalCode }: CustomerDetails): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
