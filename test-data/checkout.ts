/** The fields of the "Checkout: Your Information" form. */
export interface CustomerDetails {
  readonly firstName: string;
  readonly lastName: string;
  readonly postalCode: string;
}

/** Customer details typed into the "Checkout: Your Information" form. */
export const customer = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  postalCode: 'SW1A 1AA',
} as const satisfies CustomerDetails;

/** Error messages shown on the checkout form, exactly as the site writes them. */
export const checkoutErrors = {
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required',
} as const;

/** Heading shown when an order has been placed. */
export const ORDER_COMPLETE_MESSAGE = 'Thank you for your order!';

/** saucedemo.com charges 8% tax on the item total. */
export const TAX_RATE = 0.08;
