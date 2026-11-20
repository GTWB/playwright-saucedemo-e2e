---
name: playwright-conventions
description: The coding conventions of this saucedemo.com Playwright project (Page Object Model, locators, assertions, naming, test data, British English). Use whenever you write, change or review code in pages/, fixtures/, tests/ or test-data/.
---

# Playwright conventions for this project

These rules keep the suite readable, stable and consistent. Follow them when writing code
and check them when reviewing code.

## 1. Language

- **Everything is written in British English**: code comments, test titles, documentation,
  commit messages and agent output. Use British spelling: _behaviour, colour, organise,
  initialise, cancelled, licence (noun)_.
- Exception: names imposed by a library or by the website stay as they are
  (for example `color` in CSS, `toHaveCSS('color', ...)`, `initialize` in an API).

## 2. Project layout

| Folder              | What goes in it                                                 |
| ------------------- | --------------------------------------------------------------- |
| `pages/`            | One Page Object class per page, extending `BasePage`.           |
| `pages/components/` | Pieces of UI shared by several pages (for example the header).  |
| `fixtures/`         | `test-fixtures.js`: registers every page object as a fixture.   |
| `test-data/`        | Users, products, customer details, expected messages. No logic. |
| `tests/`            | `*.spec.js` files (one per feature) and `auth.setup.js`.        |

## 3. Page Objects

- One class per page; the constructor receives `page`, calls `super(page, '/path.html')`
  and defines **all locators as properties** (`this.loginButton = ...`).
- Methods describe **what the user does**, in domain words: `login(user)`,
  `addToCart(productName)`, `sortBy(option)`. Not `clickButton3()`.
- Page Objects **do not contain assertions** (`expect`). Assertions belong in tests.
  The only exception is a wait that is part of an action, and it must be commented.
- Locators that depend on a value become small methods: `item(productName)`.
- Add a short JSDoc comment with the page URL above each class.

## 4. Locators — in this order of preference

1. `page.getByRole('button', { name: 'Add to cart' })` — how a user or screen reader sees it.
2. `page.getByTestId('login-button')` — saucedemo.com uses `data-test`, configured as
   `testIdAttribute` in `playwright.config.js`.
3. `page.getByText('...', { exact: true })` / `getByLabel` / `getByPlaceholder`.
4. CSS selectors — **last resort only**, with a comment explaining why.

Never use XPath, `nth-child`, or long CSS chains tied to the page layout.

## 5. Tests

- Import `test` and `expect` from `../fixtures/test-fixtures.js`, **never** directly from
  `@playwright/test` (otherwise the custom fixtures are missing).
- **No locators inside tests**: use the page object properties and methods.
- Group tests with `test.describe('<Feature>', ...)`; shared steps go in `test.beforeEach`.
- Titles follow `should <expected result> when <situation>`, e.g.
  `should show an error when the user is locked out`.
- One behaviour per test. Tests must be independent: no test may rely on another test.
- Structure each test as Arrange → Act → Assert, separated by a blank line.
- Tests start logged in (via `storageState`). Tests that need to be logged out use
  `test.use({ storageState: { cookies: [], origins: [] } })`.

## 6. Assertions and waiting

- Use **web-first assertions**, which retry automatically:
  `await expect(locator).toHaveText(...)`, `toBeVisible()`, `toHaveCount()`, `toHaveURL()`.
- **Never** use `page.waitForTimeout()` or fixed sleeps. ESLint will fail the build.
- Do not use `expect(await locator.isVisible()).toBe(true)` — it does not retry.
- Plain `expect(value)` is fine for values you have already read (e.g. sorted arrays).
- Never leave `test.only` in the code (`forbidOnly` fails CI).

## 7. Test data

- No hard-coded usernames, passwords, product names or messages in tests:
  import them from `test-data/`.
- Secrets come from environment variables with a safe fallback (see `test-data/users.js`).

## 8. Before you finish

```bash
npm run lint
npx playwright test
npx playwright test --repeat-each=3   # proves new tests are not flaky
```
