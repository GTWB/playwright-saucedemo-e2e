---
name: write-e2e-test
description: Step-by-step procedure for adding or changing an end-to-end test or a page object in this saucedemo.com Playwright project. Use when asked to write a new test, cover a new scenario or add a page object. For fixing bugs use the fix-bug skill.
---

# Writing an end-to-end test

Always apply the `playwright-conventions` skill while following these steps.

## Step 1 — Understand the scenario

- Restate the scenario in one sentence: _"A <user> does <action> and should see <result>."_
- Decide which feature file it belongs to (`login`, `inventory`, `cart`, `checkout`,
  `navigation`). Create a new `*.spec.ts` only for a genuinely new feature.
- Check whether a similar test already exists. Do not duplicate tests.

## Step 2 — Explore the page

- Look at the existing page objects in `pages/` first: the locator may already exist.
- For new elements, find the `data-test` attribute or the accessible role/name.
  `npx playwright codegen https://www.saucedemo.com` is a quick way to discover locators.
- Do **not** copy generated code as it is: turn it into page object methods.

## Step 3 — Update or create the page object

- New locator → declare it as a `readonly` `Locator` field and assign it in the constructor
  of the right class.
- New user action → add a method with a domain name, typed parameters and return type
  (e.g. `async addToCart(productName: string): Promise<void>`), and a short comment.
- New page → create `pages/<Name>Page.ts` extending `BasePage`, then register it in
  `fixtures/test-fixtures.ts` (add it to the `Fixtures` type as well).

## Step 4 — Add test data

- New users, products, messages or form values go in `test-data/`.

## Step 5 — Write the test

```ts
import { test, expect } from '../fixtures/test-fixtures.js';
import { products } from '../test-data/products.js';

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('should update the badge when a product is added', async ({ inventoryPage, header }) => {
    await inventoryPage.addToCart(products.backpack.name); // Act

    await expect(header.cartBadge).toHaveText('1'); // Assert
  });
});
```

## Step 6 — Run and verify

```bash
npm run typecheck
npx playwright test --forbid-only tests/<file>.spec.ts
npx playwright test --forbid-only tests/<file>.spec.ts --repeat-each=3
```

- If a test fails, read the error, then open `npx playwright show-report` and the trace.
  Fix the cause; never "fix" it with `waitForTimeout` or by weakening the assertion.
- Make sure the test can actually fail: briefly change the expected value and check it goes red.

## Step 7 — Report back

Summarise in British English: which files changed, which scenarios are now covered,
and the result of the type check and the test run. Suggest asking the **reviewer** agent to check.
