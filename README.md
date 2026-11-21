# Sauce Demo — Playwright E2E test suite

An end-to-end test suite for [saucedemo.com](https://www.saucedemo.com), a demo online shop,
written with [Playwright](https://playwright.dev) in JavaScript.

It is a personal project, built while I learn Playwright end-to-end testing: I designed its
structure and orchestrated the AI agents that write and review the code. The code follows the patterns real teams use
(Page Object Model, fixtures, a saved login session, linting and a CI pipeline), and two AI
agents — a **developer** and a **reviewer** — work together, coordinated by a main agent,
to build and check it.

## What is tested

| Feature    | File                       | Scenarios                                                                  |
| ---------- | -------------------------- | -------------------------------------------------------------------------- |
| Login      | `tests/login.spec.js`      | valid login, locked-out user, wrong password, empty fields, protected page |
| Products   | `tests/inventory.spec.js`  | product list, sorting by name and by price                                 |
| Cart       | `tests/cart.spec.js`       | add, remove, badge count, cart page, persistence after reload              |
| Checkout   | `tests/checkout.spec.js`   | full order, item total + tax + total, form validation, cancel              |
| Navigation | `tests/navigation.spec.js` | logout, reset app state, back to all products                              |

## Getting started

You need [Node.js](https://nodejs.org) (LTS) installed.

```bash
npm install                          # install the dependencies
npx playwright install chromium      # download the browser
npm test                             # run all the tests
npm run report                       # open the HTML report
```

## Useful commands

| Command                                     | What it does                                         |
| ------------------------------------------- | ---------------------------------------------------- |
| `npm test`                                  | Runs every test, without showing the browser.        |
| `npm run test:headed`                       | Runs the tests and shows the browser.                |
| `npm run test:ui`                           | Opens Playwright UI mode (great for debugging).      |
| `npm run test:debug`                        | Runs step by step with the inspector.                |
| `npx playwright test tests/cart.spec.js`    | Runs one file.                                       |
| `npx playwright test tests/cart.spec.js:13` | Runs the test that starts at line 13.                |
| `npx playwright test --repeat-each=3`       | Runs everything three times to spot flaky tests.     |
| `npm run report`                            | Opens the last HTML report.                          |
| `npm run lint`                              | Checks the code style and Playwright best practices. |
| `npm run format`                            | Formats the code with Prettier.                      |

## Project structure

```
├── .claude/
│   ├── agents/        developer.md, reviewer.md
│   └── skills/        playwright-conventions, write-e2e-test, fix-bug, code-review
├── .github/workflows/ playwright.yml   → runs lint + tests on every push
├── pages/             Page Objects: one class per page of the site
│   └── components/    parts shared by many pages (the header)
├── fixtures/          test-fixtures.js → gives page objects to the tests
├── test-data/         users, products, customer details, expected messages
├── tests/             auth.setup.js + one *.spec.js per feature
├── playwright.config.js
└── eslint.config.mjs
```

### How the pieces fit together

1. **`tests/auth.setup.js`** runs first. It logs in as `standard_user` and saves the session
   to `.auth/user.json`.
2. Every other test starts **already logged in** by loading that file (`storageState`).
   The login tests start logged out on purpose.
3. A test asks for the page objects it needs (`{ inventoryPage, header }`); the fixtures in
   **`fixtures/test-fixtures.js`** create them.
4. Page objects in **`pages/`** know _where_ things are on the page (locators) and _how_ to
   do things (methods such as `addToCart`). Tests only say _what_ should happen.
5. Expected values come from **`test-data/`**, so nothing is typed twice.

## Continuous integration

`.github/workflows/playwright.yml` runs on every push and pull request (and by hand from the
**Actions** tab). It installs the dependencies, runs the linter, installs Chromium, runs the
tests and uploads the HTML report as an artefact called `playwright-report`
(download it from the run's summary page).

Optionally, add a repository secret called `SAUCE_PASSWORD` to override the demo password.

## AI agent orchestration

The agents live in `.claude/agents/` and are used from [Claude Code](https://claude.com/claude-code).
Each agent loads its **skills** (instruction manuals) from `.claude/skills/`.

| Agent       | What it does                                                                                                  |
| ----------- | ------------------------------------------------------------------------------------------------------------- |
| `developer` | Writes new tests and page objects, and fixes bugs: failing or flaky tests, red CI runs and reviewer findings. |
| `reviewer`  | Reviews the code for bugs, flaky tests and inconsistencies. Never edits files.                                |

I only talk to the **main agent** (the Claude Code session). It acts as the orchestrator:
it decides which sub-agent should do the job, writes it a self-contained brief, passes the
output of one agent to the next and reports the outcome back to me.

```
me ──► main agent ──► developer   writes the code
           │
           ├────────► reviewer    reviews it
           │
           ├────────► developer   fixes the findings (if any)
           │
me ◄───────┘          summary: what changed, test and lint results, open points
```

Example requests to the main agent:

- _"Add a test that checks problem_user sees broken images."_
- _"Review my uncommitted changes."_
- _"Fix the failing checkout test."_

The full orchestration rules are in `CLAUDE.md`.

## Licence

MIT
