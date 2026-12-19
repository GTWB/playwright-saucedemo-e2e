/** A product on sale, with its price in US dollars. */
export interface Product {
  readonly name: string;
  readonly price: number;
}

/** Products sold on saucedemo.com, with their prices in US dollars. */
export const products = {
  backpack: { name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { name: 'Sauce Labs Bike Light', price: 9.99 },
  boltTShirt: { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
  fleeceJacket: { name: 'Sauce Labs Fleece Jacket', price: 49.99 },
  onesie: { name: 'Sauce Labs Onesie', price: 7.99 },
  redTShirt: { name: 'Test.allTheThings() T-Shirt (Red)', price: 15.99 },
} as const satisfies Record<string, Product>;

export const PRODUCT_COUNT = Object.keys(products).length;

/** Title shown in the header of the products page. */
export const PRODUCTS_PAGE_TITLE = 'Products';

// Typed as plain `Product[]` so the helpers below return `string[]` and `number[]`.
const productList: Product[] = Object.values(products);
const names = (): string[] => productList.map((product) => product.name);
const prices = (): number[] => productList.map((product) => product.price);
const formatPrice = (price: number): string => `$${price.toFixed(2)}`;

/**
 * The order the site should show after each sort option.
 * They are calculated from `products` above, so a new product only needs adding once.
 */
export const expectedOrder = {
  namesAtoZ: names().sort(),
  namesZtoA: names().sort().reverse(),
  pricesLowToHigh: prices()
    .sort((a, b) => a - b)
    .map(formatPrice),
  pricesHighToLow: prices()
    .sort((a, b) => b - a)
    .map(formatPrice),
};

/** Values of the options in the "sort" drop-down on the products page. */
export const sortOptions = {
  nameAscending: 'az',
  nameDescending: 'za',
  priceLowToHigh: 'lohi',
  priceHighToLow: 'hilo',
} as const;

/** One of the values in `sortOptions`: 'az' | 'za' | 'lohi' | 'hilo'. */
export type SortOption = (typeof sortOptions)[keyof typeof sortOptions];
