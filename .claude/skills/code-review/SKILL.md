---
name: code-review
description: Checklist and report format for reviewing code in this saucedemo.com Playwright project. Use when asked to review changes, a branch, a file or the whole suite for bugs, flakiness and consistency.
---

# Reviewing the code

Use the `playwright-conventions` skill as the reference for "correct".

## Step 1 — Decide what to review

- If there are uncommitted changes or a branch: `git status`, `git diff`, `git diff main...HEAD`.
- Otherwise review the files or folder you were asked about.
- Read every changed file in full, plus the page objects and fixtures they use.

## Step 2 — Run the automatic checks

```bash
npm run typecheck
npx playwright test --forbid-only
```

Report the results. A red type check or test run is always a 🔴 finding.

## Step 3 — Go through the checklist

**Correctness (🔴 bug)**

- Does each test assert the behaviour its title promises? Could it pass when the feature is broken?
- Missing `await` before Playwright calls or `expect(locator)` assertions.
- Wrong expected values (prices, messages, URLs), wrong regular expressions in `toHaveURL`.
- Tests that depend on each other or on execution order.

**Playwright rules no tool checks for us (🔴 / 🟠 / 🟡)**

No tool checks these automatically, so the reviewer enforces them by reading the code:

- 🔴 `test.only` or `describe.only` left in the code (CI's `forbidOnly` would fail the run).
- 🔴 A test with no assertion, or an assertion that is never awaited.
- 🔴 `page.pause()` left in the code: it hangs CI until the timeout.
- 🟠 `page.waitForTimeout()` or any fixed sleep (`setTimeout`, `new Promise(r => setTimeout(...))`).
- 🟠 Non-retrying checks instead of web-first assertions, e.g.
  `expect(await locator.isVisible()).toBe(true)` or `expect(await locator.textContent())...`;
  use `await expect(locator).toBeVisible()` / `toHaveText(...)` instead.
- 🟠 `networkidle` (`waitForLoadState('networkidle')` or `waitUntil: 'networkidle'`): it is
  unreliable; wait for a web-first assertion on the element you need instead.
- 🟠 `{ force: true }` on actions: it skips the actionability checks and hides real problems.
- 🟠 `test.skip` / `test.fixme` without a comment explaining why.
- 🟡 `if`/`else` or loops around assertions inside a test (one behaviour per test).
- 🟡 Element handles (`page.$`, `page.$$`, `elementHandle`) instead of locators.
- 🟡 `expect` outside a test or hook (for example at the top level of a spec file).

**Flakiness (🟠 risk)**

- Reading values (`textContent`, `allTextContents`) before the page is ready, with no
  web-first assertion beforehand.
- Fragile locators: CSS chains, `nth()`, XPath, text that is likely to change.
- Shared state between tests (cart contents, logged-in session).

**Consistency (🟡)**

- Locators or `new SomePage(page)` inside tests instead of page objects/fixtures.
- `expect` inside page objects.
- Hard-coded data that belongs in `test-data/`.
- Imports from `@playwright/test` in spec files instead of `fixtures/test-fixtures.ts`.
- Test titles that do not follow `should ... when ...`.
- Type shortcuts that hide mistakes: `any`, `@ts-ignore`, `@ts-expect-error` or a `!`
  non-null assertion without a comment explaining why.
- Text that is not in British English (comments, titles, docs).
- Duplicated code that should be a page object method or a `beforeEach`.

**Security and configuration (🔴 / 🟡)**

- Real secrets committed to the repository.
- Changes to `playwright.config.ts` or `.github/workflows/` that alter retries, workers,
  browsers or triggers without a reason.

## Step 4 — Write the report

Do **not** change any file. Use this template:

```markdown
## Review summary

<one or two sentences: overall quality and whether it is ready to merge>

Type check: ✅/❌ Tests: ✅ <passed>/<total> or ❌ <details>

## Findings

### 🔴 Bugs

- `path/to/file.ts:42` — <what is wrong> → <why it matters> → **Fix:** <concrete suggestion, with code if short>

### 🟠 Flakiness risks

- ...

### 🟡 Consistency

- ...

### 💡 Suggestions

- ...

## Verdict

✅ Ready / ⚠️ Ready after the 🔴 fixes / ❌ Needs rework
```

Leave out empty sections. Order findings by importance. Be specific and kind:
explain _why_, so the author learns something.

End by suggesting that the **developer** agent fixes the findings, starting with the 🔴 ones.
