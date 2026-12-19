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
| `fixtures/`         | `test-fixtures.ts`: registers every page object as a fixture.   |
| `test-data/`        | Users, products, customer details, expected messages. No logic. |
| `tests/`            | `*.spec.ts` files (one per feature) and `auth.setup.ts`.        |

## 3. Page Objects

- One class per page; the constructor receives `page`, calls `super(page, '/path.html')`
  and defines **all locators as properties** (`this.loginButton = ...`), each declared as a
  `readonly` field of type `Locator` (`readonly loginButton: Locator;`).
- Methods describe **what the user does**, in domain words: `login(user)`,
  `addToCart(productName)`, `sortBy(option)`. Not `clickButton3()`.
- Page Objects **do not contain assertions** (`expect`). Assertions belong in tests.
  The only exception is a wait that is part of an action, and it must be commented.
- Locators that depend on a value become small methods: `item(productName)`.
- Add a short doc comment with the page URL above each class. Types go in the TypeScript
  signatures, not in JSDoc `@param {type}` tags.

## 4. Locators — in this order of preference

1. `page.getByRole('button', { name: 'Add to cart' })` — how a user or screen reader sees it.
2. `page.getByTestId('login-button')` — saucedemo.com uses `data-test`, configured as
   `testIdAttribute` in `playwright.config.ts`.
3. `page.getByText('...', { exact: true })` / `getByLabel` / `getByPlaceholder`.
4. CSS selectors — **last resort only**, with a comment explaining why.

Never use XPath, `nth-child`, or long CSS chains tied to the page layout.

## 5. Tests

- Import `test` and `expect` from `../fixtures/test-fixtures.js` (`.js` suffix on purpose, see §8), **never** directly from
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
- **Never** use `page.waitForTimeout()` or fixed sleeps: they make tests slow and flaky.
  The reviewer treats them as a finding.
- Do not use `expect(await locator.isVisible()).toBe(true)` — it does not retry.
- Plain `expect(value)` is fine for values you have already read (e.g. sorted arrays).
- Never leave `test.only` in the code (`forbidOnly` fails CI, and `--forbid-only` fails a local run).
- Never leave `page.pause()`, never use `networkidle` or `{ force: true }`, and use locators,
  not element handles.

## 7. Test data

- No hard-coded usernames, passwords, product names or messages in tests:
  import them from `test-data/`.
- Secrets come from environment variables with a safe fallback (see `test-data/users.ts`).

## 8. TypeScript

- Everything is TypeScript with `strict` mode on (see `tsconfig.json`). `tsc` only checks
  types (`noEmit`); Playwright runs the `.ts` files directly.
- `tsconfig.json` also turns on `noUnusedLocals`, `noUnusedParameters`, `noImplicitOverride`
  and `noFallthroughCasesInSwitch`: unused variables, imports and parameters fail the type
  check, and a method that overrides a `BasePage` method must be marked `override`.
- Relative imports use the **`.js` extension**, as Node ES modules expect, even though the
  file on disk is `.ts`: `import { BasePage } from './BasePage.js';`.
- Use `import type { Page, Locator } from '@playwright/test';` for imports used only as types
  (`verbatimModuleSyntax` enforces this).
- Give every method parameter and return type an explicit type (`Promise<void>` for actions,
  `Locator` for locator helpers).
- Describe test data with an interface (`User`, `CustomerDetails`, `Product`) and check the
  objects with `as const satisfies ...`, so the exact values and keys are kept.
- New fixtures are added to the `Fixtures` type in `fixtures/test-fixtures.ts`.
- No `any`, `@ts-ignore` or `!` non-null assertions to silence the compiler; if one is truly
  needed, add a comment explaining why.

## 9. Before you finish

```bash
npm run typecheck
npx playwright test --forbid-only                  # a stray test.only fails the run
npx playwright test --forbid-only --repeat-each=3  # proves new tests are not flaky
```
